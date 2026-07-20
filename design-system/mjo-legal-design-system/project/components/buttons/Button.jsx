import React from 'react';

const sizes = {
  sm: { padding: '8px 16px', fontSize: '13px', minHeight: '36px' },
  md: { padding: '12px 24px', fontSize: '15px', minHeight: '46px' },
  lg: { padding: '16px 34px', fontSize: '16px', minHeight: '56px' },
};

const variants = {
  primary: {
    background: 'var(--mjo-espresso)',
    color: 'var(--warm-50)',
    border: '1.5px solid var(--mjo-espresso)',
    boxShadow: 'var(--shadow-md)',
  },
  wine: {
    background: 'var(--mjo-wine)',
    color: 'var(--warm-50)',
    border: '1.5px solid var(--mjo-wine)',
    boxShadow: 'var(--shadow-wine)',
  },
  secondary: {
    background: 'transparent',
    color: 'var(--mjo-wine-deep)',
    border: '1.5px solid var(--border-strong)',
    boxShadow: 'none',
  },
  tan: {
    background: 'var(--mjo-tan)',
    color: 'var(--mjo-wine-deep)',
    border: '1.5px solid var(--mjo-tan)',
    boxShadow: 'var(--shadow-sm)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--mjo-wine-deep)',
    border: '1.5px solid transparent',
    boxShadow: 'none',
  },
};

/**
 * MJO Legal primary button. Warm, calm, editorial.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  disabled = false,
  fullWidth = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;

  const hoverStyle = !disabled && hover ? hoverFor(variant) : null;

  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        width: fullWidth ? '100%' : 'auto',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        letterSpacing: '0.02em',
        lineHeight: 1,
        borderRadius: 'var(--radius-pill)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'all var(--dur) var(--ease-out)',
        ...s,
        ...v,
        ...(hoverStyle || {}),
        ...style,
      }}
      {...rest}
    >
      {iconLeft ? <span style={{ display: 'inline-flex', fontSize: '1.15em' }}>{iconLeft}</span> : null}
      {children}
      {iconRight ? <span style={{ display: 'inline-flex', fontSize: '1.15em' }}>{iconRight}</span> : null}
    </button>
  );
}

function hoverFor(variant) {
  switch (variant) {
    case 'primary':
      return { background: 'var(--warm-800)', borderColor: 'var(--warm-800)', transform: 'translateY(-1px)' };
    case 'wine':
      return { background: 'var(--mjo-wine-deep)', borderColor: 'var(--mjo-wine-deep)', transform: 'translateY(-1px)' };
    case 'secondary':
      return { borderColor: 'var(--mjo-wine)', color: 'var(--mjo-wine)' };
    case 'tan':
      return { background: 'var(--mjo-tan-deep)', borderColor: 'var(--mjo-tan-deep)', transform: 'translateY(-1px)' };
    case 'ghost':
      return { background: 'var(--warm-100)' };
    default:
      return null;
  }
}
