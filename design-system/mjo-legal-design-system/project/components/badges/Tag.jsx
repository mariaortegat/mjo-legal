import React from 'react';

/**
 * Outlined keyword/category tag — for service areas, filters, metadata.
 */
export function Tag({ children, active = false, icon, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '7px',
        padding: '7px 15px',
        fontFamily: 'var(--font-sans)',
        fontSize: '13px',
        fontWeight: 400,
        letterSpacing: '0.02em',
        lineHeight: 1.2,
        borderRadius: 'var(--radius-pill)',
        cursor: rest.onClick ? 'pointer' : 'default',
        transition: 'all var(--dur) var(--ease-out)',
        border: '1px solid',
        borderColor: active ? 'var(--mjo-wine)' : 'var(--border-strong)',
        background: active ? 'var(--mjo-wine)' : (hover ? 'var(--warm-100)' : 'transparent'),
        color: active ? 'var(--warm-50)' : 'var(--text-body)',
        ...style,
      }}
      {...rest}
    >
      {icon ? <span style={{ display: 'inline-flex', fontSize: '1.05em', opacity: 0.85 }}>{icon}</span> : null}
      {children}
    </span>
  );
}
