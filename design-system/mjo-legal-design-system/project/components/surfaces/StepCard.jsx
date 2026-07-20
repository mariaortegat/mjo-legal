import React from 'react';

/**
 * Numbered step card — "Paso 1 · Recibe la secuencia". For
 * how-it-works / process sections.
 */
export function StepCard({ step, title, children, tone = 'wine', style = {}, ...rest }) {
  const tones = {
    wine: { bg: 'var(--info-bg)', fg: 'var(--mjo-wine-deep)' },
    tan: { bg: 'var(--warm-150)', fg: 'var(--mjo-tan-deep)' },
    sage: { bg: 'var(--ok-bg)', fg: 'var(--ok)' },
  }[tone] || { bg: 'var(--info-bg)', fg: 'var(--mjo-wine-deep)' };

  return (
    <div
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-6)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          alignSelf: 'flex-start',
          display: 'inline-flex',
          alignItems: 'center',
          padding: '5px 14px',
          borderRadius: 'var(--radius-pill)',
          background: tones.bg,
          color: tones.fg,
          fontFamily: 'var(--font-sans)',
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        {step}
      </span>
      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '24px',
          fontWeight: 600,
          lineHeight: 1.1,
          color: 'var(--text-strong)',
          margin: 0,
        }}
      >
        {title}
      </h4>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
        {children}
      </p>
    </div>
  );
}
