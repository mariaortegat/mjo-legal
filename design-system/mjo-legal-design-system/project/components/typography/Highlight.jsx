import React from 'react';

const tones = {
  tan: { background: 'linear-gradient(transparent 58%, var(--mjo-tan) 58%)', color: 'inherit' },
  blush: { background: 'linear-gradient(transparent 58%, var(--mjo-blush) 58%)', color: 'inherit' },
  wine: { background: 'var(--mjo-wine)', color: 'var(--warm-50)', padding: '0.05em 0.28em', borderRadius: 'var(--radius-xs)' },
};

/**
 * Hand-drawn marker highlight on a run of text — used to emphasise the
 * key words in a headline (the brand's warm take on the highlighter motif).
 */
export function Highlight({ children, tone = 'tan', style = {}, ...rest }) {
  const t = tones[tone] || tones.tan;
  return (
    <mark
      style={{
        background: t.background,
        color: t.color,
        padding: t.padding || '0 0.04em',
        borderRadius: t.borderRadius || 0,
        WebkitBoxDecorationBreak: 'clone',
        boxDecorationBreak: 'clone',
        ...style,
      }}
      {...rest}
    >
      {children}
    </mark>
  );
}
