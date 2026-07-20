import React from 'react';

const tones = {
  wine:    { bg: 'var(--info-bg)',   fg: 'var(--mjo-wine-deep)' },
  tan:     { bg: 'var(--warm-150)',  fg: 'var(--mjo-tan-deep)' },
  neutral: { bg: 'var(--warm-150)',  fg: 'var(--text-muted)' },
  success: { bg: 'var(--ok-bg)',     fg: 'var(--ok)' },
  warning: { bg: 'var(--warn-bg)',   fg: 'var(--warn)' },
  danger:  { bg: 'var(--danger-bg)', fg: 'var(--danger)' },
  solid:   { bg: 'var(--mjo-wine)',  fg: 'var(--warm-50)' },
};

/**
 * Small status / category pill.
 */
export function Badge({ children, tone = 'wine', dot = false, style = {}, ...rest }) {
  const t = tones[tone] || tones.wine;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 12px',
        fontFamily: 'var(--font-sans)',
        fontSize: '12px',
        fontWeight: 500,
        letterSpacing: '0.04em',
        lineHeight: 1.4,
        borderRadius: 'var(--radius-pill)',
        background: t.bg,
        color: t.fg,
        ...style,
      }}
      {...rest}
    >
      {dot ? (
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor', opacity: 0.8 }} />
      ) : null}
      {children}
    </span>
  );
}
