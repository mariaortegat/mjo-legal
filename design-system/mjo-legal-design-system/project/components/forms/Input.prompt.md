Warm, rounded form fields with an uppercase eyebrow label and a wine focus ring.

```jsx
<Input label="Nombre" placeholder="¿Cómo te llamas?" />
<Input label="Email" type="email" iconLeft={<i className="ph ph-envelope-simple" />} hint="No comparto tu correo." />
<Input label="Marca" error="Este campo es obligatorio." />
<Textarea label="Cuéntame tu proyecto" rows={5} placeholder="En lenguaje natural, sin tecnicismos." />
```

Both share label / hint / focus styling. `Input` adds `error` and `iconLeft`.
