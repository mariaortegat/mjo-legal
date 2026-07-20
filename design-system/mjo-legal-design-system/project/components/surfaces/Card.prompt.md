Surfaces and content cards — the backbone of MJO Legal layouts.

```jsx
<Card variant="cream" hover>…</Card>
<Card variant="wine">Bloque destacado en color de marca</Card>

<ServiceCard icon={<i className="ph ph-trademark-registered" />} title="Registro de Marca">
  Protejo el nombre, logo y esencia de tu proyecto ante la autoridad.
</ServiceCard>

<StepCard step="Paso 1" title="Conversamos">Sin tecnicismos, me cuentas tu idea.</StepCard>

<div style={{ display: 'flex', gap: 48 }}>
  <StatBlock value="+200" label="Marcas registradas" />
  <StatBlock value="98%" label="Tasa de aprobación" />
</div>
```

`Card` is the base (variants white/cream/wine/outline). `ServiceCard`, `StepCard` and `StatBlock` are higher-level patterns built in the same warm language.
