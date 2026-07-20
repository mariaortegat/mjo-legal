/* MJO Legal — marketing site · middle sections (Services, Process, Testimonials) */
const { Button: B2, Eyebrow: Eb2, Highlight: Hl2, ServiceCard, StepCard, TestimonialCard, Tag } = window.MJOLegalDesignSystem_4bcfa9;
const wrapB = window.MJO_wrap;

function Services() {
  const main = [
    {
      icon: 'ph-trademark-registered', title: 'Propiedad Intelectual',
      body: 'Registro de marca, derechos de autor y protección de tu identidad. Aseguro el nombre, logo y esencia de tu proyecto ante la autoridad — para que crees con tranquilidad.',
      tags: ['Registro de marca', 'Derechos de autor', 'Renovaciones'],
    },
    {
      icon: 'ph-buildings', title: 'Creación de Empresas',
      body: 'Constitución de tu empresa de principio a fin: estructura, estatutos y trámites. Montamos la base legal de tu negocio sin que tengas que descifrar un solo formulario.',
      tags: ['Constitución', 'Estatutos', 'Estructura societaria'],
    },
  ];
  const extra = [
    { icon: 'ph-scroll', title: 'Contratos a tu medida', body: 'Acuerdos claros con socios, clientes y colaboradores.' },
    { icon: 'ph-chats-circle', title: 'Asesoría cercana', body: 'Resuelve tus dudas legales en lenguaje humano, sin letra chica.' },
  ];
  return (
    <section id="servicios" style={{ padding: '96px 0', background: 'var(--warm-100)' }}>
      <div style={wrapB}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, maxWidth: 620, margin: '0 auto 52px' }}>
          <Eb2 tone="tan">En qué te acompaño</Eb2>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 4.4vw, 52px)', fontWeight: 500, lineHeight: 1.06, color: 'var(--text-strong)', margin: 0 }}>
            Dos formas de <Hl2 tone="tan">protegerte</Hl2> y crecer
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 18, lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
            Pensado para creadores, marcas y emprendedores que quieren hacer las cosas bien desde el día uno.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {main.map((s) => (
            <ServiceCard key={s.title} icon={<i className={`ph ${s.icon}`} />} title={s.title}
              footer={
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                  {s.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              }>
              {s.body}
            </ServiceCard>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 24 }}>
          {extra.map((s) => (
            <div key={s.title} style={{ display: 'flex', gap: 18, alignItems: 'flex-start', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 26 }}>
              <span style={{ display: 'inline-flex', width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--warm-100)', color: 'var(--mjo-wine)', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                <i className={`ph ${s.icon}`} />
              </span>
              <div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, color: 'var(--text-strong)', margin: '2px 0 6px' }}>{s.title}</h4>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.55, color: 'var(--text-muted)', margin: 0 }}>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { step: 'Paso 1', tone: 'wine', title: 'Conversamos', body: 'Me cuentas tu idea o proyecto en lenguaje natural. Yo escucho y traduzco lo legal a algo claro.' },
    { step: 'Paso 2', tone: 'tan', title: 'Diseñamos tu ruta', body: 'Te propongo el camino exacto — qué registrar, qué constituir y en qué orden, sin pasos de más.' },
    { step: 'Paso 3', tone: 'sage', title: 'Yo me encargo', body: 'Hago los trámites por ti y te mantengo al tanto. Tú sigues creando; lo legal queda en buenas manos.' },
  ];
  return (
    <section id="proceso" style={{ padding: '96px 0', background: 'var(--bg-page)' }}>
      <div style={wrapB}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 56, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Eb2 tone="wine">Cómo trabajo</Eb2>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 4.4vw, 52px)', fontWeight: 500, lineHeight: 1.06, color: 'var(--text-strong)', margin: 0 }}>
              Tu tranquilidad legal en <Hl2 tone="blush">3 pasos</Hl2>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 18, lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
              Nada de formularios imposibles ni reuniones llenas de tecnicismos. Un proceso humano, hecho a tu ritmo.
            </p>
            <div style={{ marginTop: 8 }}>
              <B2 iconRight={<i className="ph ph-arrow-right" />}>Empecemos hoy</B2>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {steps.map((s) => <StepCard key={s.step} step={s.step} tone={s.tone} title={s.title}>{s.body}</StepCard>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { rating: 5, quote: 'Registré mi marca sin entender nada de leyes. María lo hizo simple, cercano y rápido.', name: 'Valentina Ríos', role: 'Fundadora · Estudio Ola', tone: 'cream' },
    { rating: 5, quote: 'Monté mi empresa en semanas. Por fin alguien que me habla claro y no me marea con tecnicismos.', name: 'Diego Soto', role: 'CEO · Cabida', tone: 'wine' },
    { rating: 5, quote: 'Sentí que entendía mi proyecto creativo de verdad. Protegió mi trabajo como si fuera suyo.', name: 'Camila Vega', role: 'Ilustradora', tone: 'cream' },
  ];
  return (
    <section id="testimonios" style={{ padding: '96px 0', background: 'var(--warm-100)' }}>
      <div style={wrapB}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, maxWidth: 600, margin: '0 auto 52px' }}>
          <Eb2 tone="tan">Personas reales, resultados reales</Eb2>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 4.4vw, 52px)', fontWeight: 500, lineHeight: 1.06, color: 'var(--text-strong)', margin: 0 }}>
            Lo que dicen quienes ya dieron el <span style={{ fontStyle: 'italic', color: 'var(--mjo-tan-deep)' }}>paso</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, alignItems: 'start' }}>
          {t.map((x) => (
            <TestimonialCard key={x.name} variant={x.tone} rating={x.rating} quote={x.quote} name={x.name} role={x.role} />
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Services, Process, Testimonials });
