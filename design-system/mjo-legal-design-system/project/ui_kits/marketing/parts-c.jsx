/* MJO Legal — marketing site · closing sections (About, Contact, FAQ, Footer) */
const { Button: B3, Eyebrow: Eb3, Highlight: Hl3, Input, Textarea, Badge: Bd3 } = window.MJOLegalDesignSystem_4bcfa9;
const wrapC = window.MJO_wrap;
const Photo3 = window.MJO_Photo;
const Logo3 = window.MJO_Logo;

function About() {
  const points = [
    ['ph-hand-heart', 'Trato cercano', 'Te hablo como persona, no como expediente.'],
    ['ph-translate', 'Cero tecnicismos', 'Traduzco lo legal a un idioma que entiendes.'],
    ['ph-sparkle', 'Mirada fresca', 'Me inspiro en otras industrias para hacerlo distinto.'],
  ];
  return (
    <section id="sobre-mi" style={{ padding: '96px 0', background: 'var(--bg-page)' }}>
      <div style={{ ...wrapC, display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 56, alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <Photo3 label="Tu retrato" ratio="4 / 5" tone="tan" icon="ph-user-focus" />
          <div style={{ position: 'absolute', top: -18, right: -18 }}>
            <span style={{ fontFamily: 'var(--font-script)', fontSize: 52, color: 'var(--mjo-espresso)', transform: 'rotate(-8deg)', display: 'inline-block' }}>cercana</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Eb3 tone="wine">Sobre mí</Eb3>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 4.4vw, 52px)', fontWeight: 500, lineHeight: 1.06, color: 'var(--text-strong)', margin: 0 }}>
            Soy María José, y lo legal me apasiona <Hl3 tone="tan">de verdad</Hl3>
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 18, lineHeight: 1.65, color: 'var(--text-muted)', margin: 0 }}>
            Soy abogada especializada en propiedad intelectual y creación de empresas. Trabajo distinto a lo tradicional: con calidez, lenguaje natural y una mirada que toma prestado lo mejor de otras industrias. Creo que proteger tus ideas y montar tu negocio puede sentirse humano, claro y hasta bonito.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 4 }}>
            {points.map(([icon, t, d]) => (
              <div key={t} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ display: 'inline-flex', width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--warm-100)', color: 'var(--mjo-wine)', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                  <i className={`ph ${icon}`} />
                </span>
                <div>
                  <strong style={{ fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 600, color: 'var(--text-strong)' }}>{t}</strong>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-muted)', margin: '2px 0 0' }}>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = React.useState(false);
  return (
    <section id="contacto" style={{ padding: '96px 0', background: 'var(--bg-page)' }}>
      <div style={wrapC}>
        <div style={{ background: 'var(--mjo-espresso)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div style={{ padding: 'clamp(36px, 4vw, 60px)', display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
            <Eb3 tone="onDark">Agenda tu consulta</Eb3>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 3.6vw, 46px)', fontWeight: 500, lineHeight: 1.06, color: 'var(--warm-50)', margin: 0 }}>
              Cuéntame tu idea. El primer paso es <span style={{ fontStyle: 'italic', color: 'var(--mjo-tan)' }}>conversar</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, lineHeight: 1.6, color: 'var(--text-on-ink-muted)', margin: 0 }}>
              Sin compromiso y en lenguaje claro. Te respondo en menos de 24 horas hábiles.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
              {[['ph-envelope-simple', 'hola@mjolegal.com'], ['ph-whatsapp-logo', '+57 300 000 0000'], ['ph-map-pin', 'Atención online · Latinoamérica']].map(([i, t]) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--warm-50)', fontFamily: 'var(--font-sans)', fontSize: 15 }}>
                  <i className={`ph ${i}`} style={{ fontSize: 20, color: 'var(--mjo-tan)' }} />{t}
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'var(--white)', padding: 'clamp(32px, 3.5vw, 48px)' }}>
            {sent ? (
              <div style={{ height: '100%', minHeight: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 14 }}>
                <span style={{ display: 'inline-flex', width: 64, height: 64, borderRadius: '50%', background: 'var(--ok-bg)', color: 'var(--ok)', alignItems: 'center', justifyContent: 'center', fontSize: 34 }}>
                  <i className="ph ph-check" />
                </span>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: 'var(--text-strong)', margin: 0 }}>¡Gracias! Te escribo pronto</h4>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>Revisaré tu mensaje y te responderé en menos de 24 horas hábiles.</p>
                <B3 variant="secondary" size="sm" onClick={() => setSent(false)}>Enviar otro</B3>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Input label="Nombre" placeholder="¿Cómo te llamas?" required />
                <Input label="Email" type="email" iconLeft={<i className="ph ph-envelope-simple" />} placeholder="tu@correo.com" required />
                <Textarea label="Cuéntame tu proyecto" rows={4} placeholder="En lenguaje natural, sin tecnicismos." />
                <B3 type="submit" fullWidth size="lg" iconRight={<i className="ph ph-paper-plane-tilt" />}>Enviar mensaje</B3>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a, open, onClick }) {
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button onClick={onClick} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '24px 4px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 600, color: 'var(--text-strong)' }}>{q}</span>
        <i className={`ph ${open ? 'ph-minus' : 'ph-plus'}`} style={{ fontSize: 22, color: 'var(--mjo-wine)', flexShrink: 0 }} />
      </button>
      <div style={{ maxHeight: open ? 240 : 0, overflow: 'hidden', transition: 'max-height var(--dur-slow) var(--ease-out)' }}>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: 1.65, color: 'var(--text-muted)', margin: '0 0 24px', maxWidth: 640 }}>{a}</p>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = React.useState(0);
  const faqs = [
    ['¿Necesito saber de leyes para empezar?', 'Para nada. Justamente mi trabajo es traducir lo legal a un lenguaje claro. Tú me cuentas tu idea y yo me encargo del resto.'],
    ['¿Cuánto tarda registrar una marca?', 'El trámite varía según el país, pero te doy una estimación realista desde la primera conversación y te acompaño en cada etapa.'],
    ['¿Atiendes de forma online?', 'Sí. Trabajo con creadores y emprendedores de toda Latinoamérica de manera 100% online, con la misma cercanía que en persona.'],
    ['¿Y si solo tengo dudas y aún no sé qué necesito?', 'Esa es la mejor forma de empezar. Agenda una consulta y juntos definimos qué tiene sentido para tu proyecto, sin presionarte a contratar nada.'],
  ];
  return (
    <section style={{ padding: '96px 0', background: 'var(--warm-100)' }}>
      <div style={{ ...wrapC, maxWidth: 880 }}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginBottom: 36 }}>
          <Eb3 tone="tan">Preguntas frecuentes</Eb3>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 4.4vw, 50px)', fontWeight: 500, lineHeight: 1.06, color: 'var(--text-strong)', margin: 0 }}>
            Resolvamos tus <Hl3 tone="tan">dudas</Hl3>
          </h2>
        </div>
        <div>
          {faqs.map(([q, a], i) => <FAQItem key={q} q={q} a={a} open={open === i} onClick={() => setOpen(open === i ? -1 : i)} />)}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    ['Servicios', ['Propiedad Intelectual', 'Registro de marca', 'Creación de empresas', 'Contratos']],
    ['Explora', ['Cómo trabajo', 'Testimonios', 'Sobre mí', 'Agenda tu consulta']],
  ];
  return (
    <footer style={{ background: 'var(--warm-900)', color: 'var(--warm-200)', padding: '64px 0 36px' }}>
      <div style={wrapC}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 40, paddingBottom: 44, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 320 }}>
            <Logo3 variant="cream" height={34} />
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.6, color: 'var(--warm-300)', margin: 0 }}>
              Propiedad intelectual y creación de empresas, con calidez y lenguaje humano.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['ph-instagram-logo', 'ph-linkedin-logo', 'ph-whatsapp-logo'].map((i) => (
                <a key={i} href="#" style={{ display: 'inline-flex', width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', color: 'var(--warm-100)', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                  <i className={`ph ${i}`} />
                </a>
              ))}
            </div>
          </div>
          {cols.map(([h, items]) => (
            <div key={h} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--mjo-tan)' }}>{h}</span>
              {items.map((it) => <a key={it} href="#" style={{ fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--warm-200)' }}>{it}</a>)}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 24, flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--warm-400)' }}>© 2026 MJO Legal · Propiedad Intelectual</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--warm-400)' }}>Hecho con calidez para creadores y emprendedores</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { About, Contact, FAQ, Footer });
