Pill-shaped call-to-action button — wine fill by default; use for the single primary action on a view.

```jsx
<Button variant="primary" size="lg" iconRight={<i className="ph ph-arrow-right" />}>
  Agenda tu consulta
</Button>
<Button variant="secondary">Conóceme</Button>
```

Variants: `primary` (wine, the main CTA), `secondary` (outlined), `tan` (nude accent), `ghost` (text-only). Sizes: `sm` / `md` / `lg`. Props: `iconLeft`, `iconRight`, `fullWidth`, `disabled`. Hover gently darkens and lifts 1px — never bounces.
