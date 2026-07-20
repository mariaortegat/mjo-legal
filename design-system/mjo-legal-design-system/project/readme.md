# MJO Legal — Design System

> Propiedad Intelectual · Creación de Empresas
> Una abogada cálida y cercana. Profesional pero accesible, poco convencional, fresca y estética.

This is the brand & UI design system for **MJO Legal**, the personal-brand legal practice of *María José* (MJO). She helps creators, brands and founders **register their intellectual property** and **set up their companies** — in plain, human language. The brand is deliberately *un-lawyerly*: warm, editorial, and inspired by aesthetics from outside the legal industry (fashion, lifestyle, creator brands).

The whole system ships in Spanish (LatAm). Tone is first-person, close, and reassuring.

---

## Sources provided

- **Logos** (uploaded by the client, now in `assets/`):
  - `Recurso 7@300x.png` → `assets/logo-brown-full.png` (espresso lockup + "PROPIEDAD INTELECTUAL")
  - `Recurso 11@300x.png` → `assets/logo-brown-wordmark.png` (espresso wordmark only)
  - `Recurso 13@300x.png` → `assets/logo-burgundy-full.png` (wine lockup + tagline)
  - `Recurso 77.svg` → `assets/logo-wordmark.svg` (vector wordmark; recolored variants generated)
- **Reference for layout/format only:** the client shared a long-form *Story-Selling™* sales page (marketingconmaria.com) and screenshots as **structural inspiration** — "me inspiro en otras industrias para ofrecer mis servicios de forma distinta." We borrowed its **conversion-landing structure** (highlighted headlines, pain-point block, step cards, testimonials, pricing/CTA) and rebuilt it entirely in MJO Legal's warm editorial brand. We did **not** copy that brand's visuals, colors or copy.

No codebase, Figma, or existing website was provided — the marketing UI kit is an original, in-brand representation of how the product *should* look.

> **Brand fonts.** We the client confirmed the current brand fonts: **DM Serif Display** (titles), **Montserrat** (body & UI), with **Parisienne** kept as the decorative "legal" signature script. All three load from Google Fonts.

---

## CONTENT FUNDAMENTALS — how MJO Legal writes

**Voice:** warm, close, human. Like a friend who happens to be a great lawyer.

- **Person:** first person singular ("Soy María José", "Acompaño…", "Yo me encargo"). Speaks **to** the reader as "tú" ("lo que **creas**", "tu empresa", "cuéntame tu idea"). Never corporate "nosotros" or "usted".
- **Anti-jargon is a core value.** The brand explicitly rejects legalese. Recurring promise phrases: *"sin tecnicismos"*, *"en lenguaje natural"*, *"lo legal en algo claro"*, *"cero letra chica"*.
- **Reassuring, not fear-based.** Pain points are named gently ("¿Te suena esto?") and immediately followed by relief ("La buena noticia…"). Lo legal should feel *human, claro y hasta bonito* — never a threat.
- **Casing:** Sentence case everywhere for headlines and body. UPPERCASE is reserved for **eyebrows / tags** with wide tracking (the "PROPIEDAD INTELECTUAL" lockup signal). Never all-caps headlines.
- **Emphasis:** a single **marker-highlight** on the emotional keyword of a headline (e.g. *Protege lo que **creas***), or an *italic serif* word for a softer lift. Use sparingly — one accent per headline.
- **Emoji:** **not used.** The warmth comes from typography, the script accent, and color — not emoji. (This is a deliberate departure from the infomarketer reference, which leans on 🔥🚀.)
- **Length:** short, breathable sentences. Generous white space. One idea per line.
- **Example headlines:**
  - "Protege lo que **creas** y construye tu empresa sin miedo a *lo legal*"
  - "Dos formas de **protegerte** y crecer"
  - "Tu tranquilidad legal en **3 pasos**"
  - "Soy María José, y lo legal me apasiona **de verdad**"

---

## VISUAL FOUNDATIONS

**Overall vibe:** editorial, warm, feminine-but-grounded. Cream gallery walls, espresso ink, wine accents, a whisper of nude/tan. Closer to a boutique studio or a fashion editorial than a law firm.

- **Color** (`tokens/colors.css`):
  - **Café/Espresso `#544944`** is the lead brand color — ink, CTAs, feature surfaces, links and the reversed contact block. It carries most of the design so the brand reads grounded, not overly feminine.
  - **Wine/Burgundy `#6B3243`** is a restrained **elegance accent** — used sparingly for a touch of sophistication, never as the dominant color.
  - **Tan `#C4AD9B`** is the nude accent — the "legal" script, marker highlights, hairlines, stars.
  - **Cream `#FBF8F4` / `#F5EDE4`** are the page and raised backgrounds — everything breathes on cream.
  - A single **warm neutral ramp** (`--warm-50…900`) — there is no grey or blue anywhere; all neutrals are warm.
  - Semantic accents are **muted and on-brand**: sage success, ochre warning, brick danger, wine info. Never bright/saturated UI colors.
- **Type:** display serif (DM Serif Display) for all headings; geometric sans (Montserrat) for body & UI; signature script (Parisienne) **only** as a decorative accent (logo "legal", a hand-written word like *cercana*). Display headlines are large and tight (`-0.01em`); body is airy (`1.6–1.7` line-height).
- **Backgrounds:** flat cream and flat wine. **No gradients** (the only "gradients" are the marker-highlight underlays, which read as a flat highlighter swipe). No noise/grain, no busy patterns. Imagery sits in rounded frames on cream; full-bleed is reserved for the dark pain-point and contact blocks.
- **Imagery vibe:** warm, natural light, soft. Portraits and lifestyle. Placeholders in the UI kit (`MJO_Photo`) mark where the client drops her own warm photography. We **do not** generate or hand-draw imagery.
- **Corner radii:** soft and generous. Cards `--radius-lg (18px)`; feature blocks `--radius-xl (28px)`; buttons & pills are fully rounded (`--radius-pill`). Inputs `--radius-md (12px)`.
- **Cards:** white or cream fill, **1px warm hairline border** (`--border`), low warm shadow (`--shadow-sm`). On hover, interactive cards lift `-3px` and deepen to `--shadow-md/lg`. No colored left-border accents.
- **Shadows:** warm, low, diffuse — built on brown rgba, never grey/blue (`tokens/spacing.css`). Wine buttons get a tinted `--shadow-wine`.
- **Borders:** hairline warm tan/cream. `1.5px` for inputs and outlined buttons/tags so they feel crafted.
- **Buttons:** pill-shaped. Primary = wine fill + wine-tinted shadow; hover darkens to wine-deep and lifts 1px. Secondary = outlined; Tan = nude fill; Ghost = text. Calm, never loud.
- **Motion:** gentle and editorial. `--dur 240ms` with a soft `--ease-out`; **no bounce, no spring**. Hovers fade color + lift a hair; the FAQ accordion eases height open. Respect a calm pace.
- **Hover states:** darken (buttons → wine-deep), or warm-tint backgrounds (`--warm-100`), or a 1–3px lift on cards. **Press:** color deepens (no aggressive scale-down).
- **Transparency / blur:** used once, tastefully — the sticky nav is `rgba(cream, 0.82)` + `backdrop-filter: blur` so content scrolls warmly beneath it.
- **Layout:** centered `--container (1200px)` with `32px` gutters; generous vertical rhythm (`88–96px` section padding). Two-column hero/about; symmetric card grids.

---

## ICONOGRAPHY

- **System:** **Phosphor Icons** (regular + fill weights), loaded from CDN
  (`https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css` and `…/fill/style.css`).
  Usage: `<i class="ph ph-trademark-registered"></i>`, fill variant `<i class="ph-fill ph-star"></i>`.
- **Why Phosphor:** its thin, refined, slightly rounded strokes match the editorial, crafted feel far better than heavier icon sets. This is a **substitution** — no brand icon set was supplied. If MJO has custom icons, send them and we'll vendor them into `assets/`.
- **Common glyphs:** `ph-trademark-registered`, `ph-buildings`, `ph-scroll`, `ph-seal-check`, `ph-hand-heart`, `ph-sparkle`, `ph-chats-circle`, `ph-arrow-right`, `ph-star` (ratings), `ph-instagram-logo` / `ph-whatsapp-logo` / `ph-linkedin-logo`.
- **Color:** icons take wine on cream, or tan on wine. Often sit in a `--warm-100` rounded tile (`--radius-md`).
- **Emoji:** **not used** as iconography (brand decision). **Unicode** is used only for typographic touches like the arrow in CTAs (handled via Phosphor, not raw glyphs).
- **The logo** is the hero brand asset — use the SVG variants in `assets/`, never recreate it.

---

## INDEX — what's in this system

**Root**
- `styles.css` — the single entry point consumers link (just `@import`s).
- `readme.md` — this file.
- `SKILL.md` — Agent-Skill manifest (for use in Claude Code).

**`tokens/`** — `colors.css`, `typography.css` (+ Google Fonts), `spacing.css` (spacing/radius/shadow/motion), `base.css` (element defaults + `.mjo-*` utilities).

**`assets/`** — logo variants:
- `logo-wordmark.svg` (raw), `-twotone` (espresso + tan, **primary**), `-burgundy`, `-espresso`, `-cream` (for dark bg), `-tan`, `-mono` (currentColor).
- `logo-brown-full.png`, `logo-burgundy-full.png`, `logo-brown-wordmark.png` (full PNG lockups with tagline).

**`guidelines/`** — foundation specimen cards (Design System tab): Colors (brand / neutrals / semantic), Type (display / script / body / scale / eyebrow), Spacing (scale / radius / elevation), Brand (logo / logo-on-wine / color principle).

**`components/`** — reusable React primitives (namespace `window.MJOLegalDesignSystem_<hash>` — run `check_design_system` for the exact name; each has `.jsx` + `.d.ts` + `.prompt.md` + a directory `@dsCard`):
- `buttons/` — **Button** (4 variants × 3 sizes, icons)
- `badges/` — **Badge**, **Tag**, **Avatar**
- `forms/` — **Input**, **Textarea**
- `surfaces/` — **Card**, **ServiceCard**, **StepCard**, **StatBlock**
- `feedback/` — **TestimonialCard**
- `typography/` — **Eyebrow**, **Highlight** (marker), **SectionHeading**

**`ui_kits/marketing/`** — the long-form landing page (`index.html` + `parts-a/b/c.jsx` + `app.jsx`). Sections: nav · hero · proof bar · pain points · services · process · testimonials · about · contact form · FAQ · footer. Also registered as a Starting Point ("Screens").

---

## Using the system

Link the tokens, load the bundle, read components off the namespace:

```html
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">
<script src="_ds_bundle.js"></script>
<script type="text/babel">
  const { Button, ServiceCard, Highlight } = window.MJOLegalDesignSystem_4bcfa9;
</script>
```

Build on cream, lead with café, add wine for elegance, accent with tan, write like a human.
