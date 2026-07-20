Type-level building blocks: eyebrows, headline highlights, and composed section headings.

```jsx
<Eyebrow tone="wine">Propiedad Intelectual</Eyebrow>

<h1>Protege lo que <Highlight tone="tan">creas</Highlight></h1>

<SectionHeading
  eyebrow="Cómo trabajamos"
  title={<>Tu marca registrada en <Highlight>3 pasos</Highlight></>}
  lead="Sin formularios imposibles ni lenguaje de abogado."
  align="center"
/>
```

`Highlight` tones: tan / blush (marker underlay) or wine (solid chip). `SectionHeading` accepts a ReactNode title so you can nest a `Highlight`. Use `onDark` on wine sections.
