# Inkline visual direction

## Product character

Inkline is a quiet writing desk for turning paper into editable handwriting. The page itself is the hero: a scanned sheet, a notebook, or a custom paper surface with type set carefully to its lines. The surrounding interface should feel like useful stationery, not a marketing site.

**Direction:** calm, tactile, precise. Warm paper and cool ink, with a restrained blue-green accent that signals writing and alignment. The signature detail is the contrast between the clean editing controls and the imperfect paper and handwriting preview.

## Interface system

- **Surface:** soft neutral work area (`#f5f5f2`) around white panels and warm paper (`#fffefb`). Keep the chrome quiet so a colorful user scan remains visible.
- **Ink:** deep blue charcoal (`#253743`) for primary text; muted blue gray for supporting labels.
- **Accent:** blue green (`#245f70`) for primary actions, selected states, focus cues, and local save status. Reserve red for the notebook margin and review warnings.
- **Typography:** DM Sans for controls and reading; DM Mono for small technical metadata; Georgia as a dependable editorial heading fallback; user selected handwriting fonts only on the page.
- **Spacing:** use a 4 px base rhythm, with 8–12 px control gaps and 16–24 px panel spacing. Keep the writing page generous and centered.
- **Controls:** clear labels, visible keyboard focus, distinct selected states, comfortable hit targets, and direct actions. Keep frequently used page, style, scan, and export controls close to the workspace.
- **Motion:** short ease-out feedback for hover, selection, and press only. Do not animate typing or page content. Respect reduced-motion preferences.
- **Responsive behavior:** keep page editing usable at narrow widths; allow the page list to scroll horizontally, stack panels, and preserve accessible control sizes.

## Product moments

1. Upload a page or choose a paper surface.
2. Place editable text on the page's writing lines.
3. Tune font, size, ink, and alignment without losing the page context.
4. Review scan alignment and export a print-ready image or PDF.

Keep the uploaded scan, custom paper, and handwriting output visually legible at every step. Use plain language for OCR limits and local storage behavior. Avoid generic dashboard decoration, decorative gradients, emoji icons, tiny dense labels, and motion without a functional purpose.

## Design review workflow

Use the vocabulary from Impeccable to focus review on one task at a time: audit the page, clarify controls, typeset labels, polish detail, and distill unnecessary decoration. For visual changes, review the rendered interface at desktop and mobile widths, follow a hierarchy from spacing and contrast to type and small details, and check interaction states and reduced motion. Keep each new visual flourish tied to paper, ink, scanning, or handwriting.

## References

This direction adapts principles from these public design resources; it does not include their skill files or scripts in this project:

- [Taste Skill](https://github.com/Leonxlnx/taste-skill) — product-specific art direction, reference-led design, and checking the rendered result.
- [Unslop](https://github.com/heydamir/unslop) — product-derived visual character, restrained chrome, and a deliberate visual review sequence. Licensed CC BY 4.0; this project records attribution and uses its ideas in original wording.
- [Impeccable](https://impeccable.style/) — practical design critique vocabulary and persistent design-system documentation.
- [Emil Kowalski's skills](https://github.com/emilkowalski/skills) — careful interaction feedback, restrained motion, and accessible reduced-motion behavior.
