# Inkline Project Structure

## Product direction

Inkline is a static, browser-only handwriting editor. It should deploy to Netlify, Cloudflare Pages, or GitHub Pages. Page images, documents, and user fonts stay on the device; no application server or content analytics are required. After the initial app and optional language/font assets are cached, editing and rendering should work offline.

The app has been migrated from the first HTML mockup to Vite, React, and TypeScript. Current features include editable page lines, scan upload, local ruled-line detection, opt-in printed-text OCR in English, Hindi, and Marathi, stock and user-uploaded paper, per-page style inheritance, handwriting fonts, custom font loading, multiple pages, undo/redo, IndexedDB autosave, `.inkline` project import/export, worker-based PNG rendering, print-to-PDF, and a service worker. Photographed-page correction and advanced renderer effects remain planned. Handwriting recognition is limited.

## Current repository layout

```text
Handwritten/
├── public/
│   ├── _headers                       # CSP and security headers for compatible hosts
│   ├── manifest.webmanifest            # PWA metadata
│   └── sw.js                           # App-shell and built-asset offline caching
├── src/
│   ├── App.tsx                         # Editor layout and document interactions
│   ├── main.tsx                        # React entry point, bundled fonts, service worker
│   ├── model.ts                        # Zod schemas, defaults, versioned document model
│   ├── renderer.ts                     # Deterministic page-to-canvas renderer
│   ├── storage.ts                      # IndexedDB autosave and .inkline ZIP files
│   ├── style.css                       # Responsive editor and page styling
│   └── workers/
│       ├── render.worker.ts             # OffscreenCanvas PNG export
│       ├── scan.worker.ts               # Local ruled-line projection analysis
│       └── ocr.worker.ts                # Opt-in local Tesseract recognition
├── scripts/
│   └── copy-ocr-assets.mjs              # Stages worker, WASM, and language models
├── docs/
│   └── font-credits.md                 # Font family/source credits
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── PROJECT_STRUCTURE.md
```

The renderer, storage layer, document model, and workers are kept separate from the React entry point so future processing can grow without moving work onto the UI thread.

## Planned additions

```text
src/
├── features/scan/                      # Page contours, perspective, deskew, cleanup
├── features/ocr/                       # Opt-in printed-text extraction and review
├── features/export/                    # DPI controls, multi-page PDF and ZIP batches
├── features/fonts/                     # Glyph coverage, OpenType features, fsType checks
└── workers/                            # OCR worker implemented; scan workers planned
packages/renderer/                      # Extract pure renderer for reuse and golden tests
tests/                                  # Unit, golden-image, e2e, and file-fuzz coverage
```

## Runtime and data flow

1. Vite serves the static React application and PWA assets. A service worker caches the application shell, self-hosted fonts, and renderer/WASM assets.
2. The user starts from a stock page or loads an image. Large images are decoded and downscaled for editing; the original can be retained in IndexedDB.
3. Current ruled-line detection runs locally in a worker using horizontal projection. OpenCV-based page corner detection, perspective correction, deskew, and shadow cleanup remain planned. Users can adjust line count and margins manually.
4. OCR is optional and starts only when the user selects **Extract printed text**. Tesseract.js runs with locally staged WASM and English, Hindi, or Marathi language data. Printed text is supported best; handwriting recognition is limited. Results include confidence and remain editable. The service worker caches OCR assets when requested.
5. The versioned document model stores page geometry, editable lines, selected styles, and a deterministic rendering seed. Zod validates imported and stored data; migrations upgrade older schema versions.
6. A pure renderer lays out and shapes text, applies seeded handwriting and ink/paper effects, and draws to canvas in a worker. The editor updates a quick preview first and refines it after typing settles.
7. Documents export as PNG, multi-page PDF, or a ZIP batch. Native `.inkline` project files bundle JSON, scans, and user fonts in a ZIP archive.

## Document model

Use normalized coordinates so geometry remains stable across preview sizes and export DPI. Persist a schema version and seed with every project.

```ts
type InklineDocument = {
  schemaVersion: number;
  id: string;
  title: string;
  seed: number;
  pages: DocumentPage[];
  activePageId: string;
};

type DocumentPage = {
  id: string;
  source: "preset" | "scan";
  presetId?: string;
  scanAssetId?: string;
  width: number;                 // physical page width in points
  height: number;                // physical page height in points
  orientation: "portrait" | "landscape";
  lines: WritingLine[];
  style: WritingStyle;
};

type WritingLine = {
  id: string;
  text: string;
  x: number;                     // normalized 0–1 coordinate
  baselineY: number;             // normalized 0–1 coordinate
  width: number;                 // normalized 0–1 coordinate
  confidence?: number;           // OCR confidence, when available
  indent?: number;
};

type WritingStyle = {
  fontId: string;
  fontSize: number;
  ink: "ballpoint" | "gel" | "fountain" | "pencil" | "marker";
  color: string;
  messiness: number;
  alignment: "left" | "justify" | "right";
};
```

## Renderer requirements

- Keep `packages/renderer` independent of React and the DOM so it can run in a Web Worker.
- Shape complete text runs with HarfBuzz/WASM so cursive joins and ligatures remain connected. Inspect font alternates and Unicode coverage; warn about missing glyphs and use configured fallbacks.
- Use a seeded PRNG (for example, `mulberry32`) and smoothed variation. The same document and seed must render identically; a re-roll changes the stored seed.
- Apply controlled per-glyph and line variation: baseline drift, small size/rotation/slant changes, spacing, and gradual end-of-page looseness. A single messiness control drives the defaults; advanced controls expose individual values.
- Provide ink presets with pressure-like opacity, subtle edge bleed, and color variation. Pencil uses graphite color, grain, and lower opacity. Apply tileable paper texture beneath ink.
- Offer clean/flat scan output and photographed-on-desk effects such as perspective, lighting, vignette, shadow, grain, and optional JPEG artifacts.
- Align glyph baselines to detected or preset rules, with a free-form mode. Support page margins, wrapping, paragraph indentation, page overflow, and multiple pages.
- Cache glyphs and textures, render only visible pages, and limit expensive preview work to changed pages.

## Browser storage and privacy

- Store projects and autosaves in IndexedDB. Offer to restore the last session and provide a **Delete all local data** control with storage usage.
- Import and export `.inkline` archives with `fflate`; validate archive contents, JSON schemas, image dimensions, and font sizes before loading.
- Keep OCR language data opt-in and cache it locally. Do not make network requests after initial load or send document content to analytics.
- Bundle only appropriately licensed fonts and textures. Show credits and inspect uploaded font embedding flags; warn when a font restricts embedding.
- Validate uploaded TTF, OTF, and WOFF2 files (10 MB suggested maximum), inspect with `opentype.js`, and handle invalid files without crashing.
- Self-host scripts, fonts, and WASM. Use a strict Content Security Policy and explain local file handling in the interface.

## Product capabilities

- Stock paper: plain, ruled, notebook, grid, A4, A5, Letter, Legal, custom sizes, and portrait/landscape orientations.
- Stock handwriting styles: neat print, cursive, messy, and slanted, with open-license font credits.
- Scan tools: page detection, perspective correction, deskew, ruled-line detection, background cleanup, original-versus-output comparison, and manual correction controls.
- Editing: direct manipulation of lines and text boxes, keyboard nudging, snap guides, undo/redo, autosave, zoom/pan, mobile pinch zoom, and side-by-side scan comparison.
- Writing: left/justified/right alignment, RTL support, paragraph breaks, lists, underlines, margin notes, doodles, and diagrams.
- Output: PNG at 150/300/600 DPI, physical-size multi-page PDF, and ZIP batch export. Include transparent ink-only output, JPEG quality, clean/scan-look choices, memory warnings, progress, and cancellation.
- Accessibility and resilience: mobile-friendly bottom-sheet controls, useful error messages, unsupported-browser detection, and graceful behavior for corrupt fonts and images.
- Stretch goal: a client-side handwriting sample workflow that segments an alphabet template into a personal font.

## Suggested implementation milestones

1. **Weeks 1–2 — Renderer foundation:** pure renderer package, document schema, layout/wrapping, one open-license font, ruled paper, and PNG export.
2. **Weeks 3–4 — Natural output:** deterministic variation, glyph alternates, ink/paper effects, and golden-image coverage.
3. **Weeks 5–6 — Editor:** line editing, page flow, undo/redo, IndexedDB autosave, zoom, and messiness controls.
4. **Week 7 — Fonts:** local font upload/validation, coverage and alternate analysis, and embedding-license warnings.
5. **Weeks 8–9 — Scans:** worker-based page correction, deskew, line detection, cleanup, manual correction, and optional OCR.
6. **Week 10 — Delivery:** PDF and batch export, `.inkline` archives, PWA caching, offline behavior, and mobile polish.
7. **Later — Differentiators:** handwriting-from-sample font creation and richer writing tools.

## Quality checks

- Unit tests (Vitest) cover layout, wrapping, seeded randomness, schema validation, and migrations.
- Golden-image tests compare fixed-seed renderer output with reference images (for example, using `pixelmatch`).
- Playwright covers upload → edit → export, project import/export, and offline startup.
- Fuzz corrupt fonts and images and verify clear errors rather than crashes.
- Check Safari and Firefox behavior, especially OffscreenCanvas, font feature support, workers, and memory limits.
