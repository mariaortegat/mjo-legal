---
name: mjo-legal-design
description: Use this skill to generate well-branded interfaces and assets for MJO Legal (a warm, editorial brand for an intellectual-property & company-creation lawyer), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files (`styles.css`, `tokens/`, `components/`, `ui_kits/`, `guidelines/`, `assets/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick brand reminders
- **Vibe:** warm, editorial, human. Cream backgrounds, wine lead, espresso ink, tan/nude accent. No grey, no blue, no gradients, no emoji.
- **Type:** DM Serif Display (titles), Montserrat (body/UI sans), Parisienne (decorative script only). Eyebrows are UPPERCASE with wide tracking.
- **Voice (Spanish, LatAm):** first person, close, "tú", anti-jargon ("sin tecnicismos", "en lenguaje natural"). Reassuring, not fear-based.
- **Icons:** Phosphor (`ph` / `ph-fill`), thin & refined.
- **Components:** `window.MJOLegalDesignSystem_<hash>` after loading `_ds_bundle.js` (run `check_design_system` for the exact namespace).
- **Logo:** use the SVG variants in `assets/` (default `logo-wordmark-twotone.svg`); never recreate it.
