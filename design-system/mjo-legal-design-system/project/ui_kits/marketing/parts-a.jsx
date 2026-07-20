/* MJO Legal — marketing site · top sections (Nav, Hero, Proof, Pain) */
const { Button, Badge, Eyebrow, Highlight, StatBlock, Avatar } = window.MJOLegalDesignSystem_4bcfa9;

const wrap = { width: '100%', maxWidth: 'var(--container)', margin: '0 auto', padding: '0 32px' };

function Logo({ variant = 'twotone', height = 38 }) {
  return <img src={`../../assets/logo-wordmark-${variant}.svg`} alt="MJO Legal" style={{ height, width: 'auto', display: 'block' }} />;
}

function Photo({ label, ratio = '3 / 4', tone = 'cream', icon = 'ph-image', style = {} }) {
  const bg = tone === 'wine' ? 'var(--mjo-wine)' : tone === 'tan' ? 'var(--mjo-tan)' : 'var(--warm-150)';
  const fg = tone === 'cream' ? 'var(--warm-500)' : 'rgba(255,255,255,0.75)';
  return (
    <div style={{
      aspectRatio: ratio, background: bg, borderRadius: 'var(--radius-lg)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 10, color: fg, overflow: 'hidden', position: 'relative', ...style,
    }}>
      <i className={`ph ${icon}`} style={{ fontSize: 40 }} />
      {label ? <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</span> : null}
    </div>
  );
}

function Nav() {
  const [open, setOpen] = React.useState(false);
  const links = ['Servicios', 'Cómo trabajo', 'Testimonios', 'Sobre mí'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50, background: 'rgba(251,248,244,0.82)',
      backdropFilter: 'saturate(180%) blur(12px)', borderBottom: '1px solid var(--border)',
    }}>
      <nav style={{ ...wrap, display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 76 }}>
        <Logo height={34} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
          <ul style={{ display: 'flex', gap: 30, listStyle: 'none', margin: 0, padding: 0 }}>
            {links.map((l) => (
              <li key={l}>
                <a href="#" style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-body)', fontWeight: 400 }}>{l}</a>
              </li>
            ))}
          </ul>
          <Button size="sm">Agenda tu consulta</Button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section style={{ background: 'var(--bg-page)', paddingTop: 72, paddingBottom: 56 }}>
      <div style={{ ...wrap, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 56, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Eyebrow tone="muted">Propiedad Intelectual · Creación de Empresas</Eyebrow>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 5.4vw, 72px)', fontWeight: 500, lineHeight: 1.02, letterSpacing: '-0.015em', color: 'var(--text-strong)', margin: 0 }}>
            Protege lo que <Highlight tone="tan">creas</Highlight> y construye tu empresa sin miedo a <span style={{ fontStyle: 'italic', color: 'var(--mjo-tan-deep)' }}>lo legal</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 19, lineHeight: 1.6, color: 'var(--text-muted)', margin: 0, maxWidth: 520 }}>
            Soy María José. Acompaño a creadores y emprendedores a registrar sus marcas y montar negocios sólidos — con lenguaje natural, cercano y cero tecnicismos innecesarios.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 4 }}>
            <Button size="lg" iconRight={<i className="ph ph-arrow-right" />}>Agenda tu consulta</Button>
            <Button size="lg" variant="secondary">Ver servicios</Button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 10 }}>
            <div style={{ display: 'flex' }}>
              {['Valentina Ríos', 'Diego Soto', 'Camila Vega'].map((n, i) => (
                <span key={n} style={{ marginLeft: i ? -12 : 0, border: '2px solid var(--bg-page)', borderRadius: '50%', display: 'inline-flex' }}>
                  <Avatar name={n} size="sm" tone={['wine', 'tan', 'cream'][i]} />
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ display: 'flex', gap: 2, color: 'var(--mjo-tan-deep)' }}>
                {Array.from({ length: 5 }).map((_, i) => <i key={i} className="ph-fill ph-star" style={{ fontSize: 14 }} />)}
              </span>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--text-muted)' }}>+200 marcas y empresas acompañadas</span>
            </div>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <Photo label="Tu retrato" ratio="4 / 5" tone="cream" icon="ph-user-focus" />
          <div style={{ position: 'absolute', bottom: -22, left: -22, background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ display: 'inline-flex', width: 42, height: 42, borderRadius: '50%', background: 'var(--warm-100)', color: 'var(--mjo-espresso)', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
              <i className="ph ph-seal-check" />
            </span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--text-strong)', lineHeight: 1 }}>98%</strong>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--text-muted)' }}>marcas aprobadas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProofBar() {
  const items = [['+200', 'Marcas registradas'], ['98%', 'Tasa de aprobación'], ['+80', 'Empresas constituidas'], ['15 días', 'Respuesta promedio']];
  return (
    <section style={{ background: 'var(--warm-100)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '40px 0' }}>
      <div style={{ ...wrap, display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
        {items.map(([v, l]) => <StatBlock key={l} value={v} label={l} />)}
      </div>
    </section>
  );
}

function PainPoints() {
  const pains = [
    'Tienes una marca o producto, pero te da miedo que alguien lo copie.',
    'Quieres montar tu empresa y te frena el papeleo y el lenguaje legal.',
    'Pediste asesoría antes y saliste con más dudas que respuestas.',
    'Sabes que necesitas “lo legal”, pero nadie te lo explica claro.',
  ];
  return (
    <section style={{ padding: '88px 0', background: 'var(--bg-page)' }}>
      <div style={wrap}>
        <div style={{ background: 'var(--warm-900)', borderRadius: 'var(--radius-xl)', padding: 'clamp(36px, 5vw, 64px)', color: 'var(--warm-50)' }}>
          <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            <Eyebrow tone="onDark">¿Te suena esto?</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 3.8vw, 46px)', fontWeight: 500, lineHeight: 1.1, color: 'var(--warm-50)', margin: 0 }}>
              Lo legal no debería sentirse como un <span style={{ fontStyle: 'italic', color: 'var(--mjo-tan)' }}>muro</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 40px', marginTop: 40, maxWidth: 860, marginLeft: 'auto', marginRight: 'auto' }}>
            {pains.map((p) => (
              <div key={p} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <i className="ph ph-x-circle" style={{ fontSize: 22, color: 'var(--mjo-tan)', flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16.5, lineHeight: 1.5, color: 'var(--text-on-ink-muted)', margin: 0 }}>{p}</p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 22, color: 'var(--warm-50)', margin: '40px auto 0', maxWidth: 560 }}>
            La buena noticia: con el acompañamiento correcto, todo esto se vuelve simple.
          </p>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { MJO_wrap: wrap, MJO_Logo: Logo, MJO_Photo: Photo, Nav, Hero, ProofBar, PainPoints });
