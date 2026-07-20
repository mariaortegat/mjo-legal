import React from 'react';

/**
 * Uppercase, wide-tracked eyebrow label — the brand's section signal.
 */
export function Eyebrow({ children, tone = 'tan', as = 'div', style = {}, ...rest }) {
  const color = {
    tan: 'var(--accent-text)',
    wine: 'var(--mjo-wine)',
    muted: 'var(--text-muted)',
    onDark: 'var(--mjo-tan)',
  }[tone] || 'var(--accent-text)';
  const Tag = as;
  return (
    <Tag
      style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '13px',
        fontWeight: 500,
        letterSpacing: '0.24em',
        textTransform: 'uppercase',
        color,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
