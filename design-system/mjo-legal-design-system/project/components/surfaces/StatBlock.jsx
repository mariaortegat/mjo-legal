import React from 'react';

/**
 * Big metric / proof stat — number in display serif, label below.
 */
export function StatBlock({ value, label, align = 'left', onDark = false, style = {}, ...rest }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', textAlign: align, ...style }} {...rest}>
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(40px, 5vw, 60px)',
          fontWeight: 600,
          lineHeight: 1,
          letterSpacing: '-0.02em',
          color: onDark ? 'var(--mjo-tan)' : 'var(--mjo-espresso)',
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '13px',
          fontWeight: 500,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: onDark ? 'var(--text-on-ink-muted)' : 'var(--text-muted)',
        }}
      >
        {label}
      </span>
    </div>
  );
}
