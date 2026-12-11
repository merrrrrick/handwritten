# Inkline

Inkline is a static, local-first handwriting page editor built with Vite, React, and TypeScript. It can run on a static host and keeps project data in the browser.

## Run locally

```sh
npm install
npm run dev
```

Create an optimized static deployment with `npm run build`; Vite writes the site to `dist/`. Deploy that directory to Netlify, Cloudflare Pages, or GitHub Pages. The app requires no application server.

## Current features

- Editable text lines over ruled, notebook, grid, and plain pages or an uploaded scan.
- Built-in PCCE bond paper (flattened scan) with 30 ruled rows: handwriting sits exactly on each printed line, wraps to the next row, and exports exactly as it appears in the editor.
- Custom paper image uploads that stay with the project and can be reused on any page.
- New pages inherit the active page's paper, margins, line spacing, size, font, and ink styling.
- Built-in, self-hosted handwriting fonts and local TTF/OTF/WOFF2 font loading.
- Page size, line count, margins, ink, color, and handwriting variation controls.
- Multiple pages, undo/redo, IndexedDB autosave, PNG export, and browser print-to-PDF.
- `.inkline` project archives with the document, page scans, and uploaded fonts.
- Opt-in local OCR for English, Hindi, and Marathi, with confidence cues for corrections.
- Offline app shell caching and local-only document handling.

Scan correction is manual in this first implementation; ruled-line detection works locally, but perspective correction and deskew remain planned. OCR targets printed text; handwriting recognition is limited. Font feature/license inspection, full layout shaping, tiled high-DPI export, richer scan effects, and cross-browser verification also remain future work.

## Privacy and fonts

Project edits are saved in this browser's IndexedDB. Files are not uploaded. Default fonts are self-hosted from Fontsource packages; check package licenses and credits before redistribution. User-uploaded fonts should only be used where the user's license permits it.
