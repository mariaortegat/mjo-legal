import React from 'react';

const variants = {
  cream: { background: 'var(--warm-100)', border: '1px solid var(--border)', color: 'var(--text-body)' },
  white: { background: 'var(--white)', border: '1px solid var(--border)', color: 'var(--text-body)' },
  wine: { background: 'var(--mjo-wine)', border: '1px solid var(--mjo-wine)', color: 'var(--text-on-ink)' },
  outline: { background: 'transparent', border: '1.5px solid var(--border-strong)', color: 'var(--text-body)' },
};

/**
 * Base surface container — the building block for all card patterns.
 */
export function Card({ children, variant = 'white', hover = false, padded = true, style = {}, ...rest }) {
  const [isHover, setHover] = React.useState(false);
  const v = variants[variant] || variants.white;
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: 'var(--radius-lg)',
        padding: padded ? 'var(--space-6)' : 0,
        boxShadow: hover && isHover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        transform: hover && isHover ? 'translateY(-3px)' : 'none',
        transition: 'box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)',
        ...v,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
