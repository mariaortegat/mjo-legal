import React from 'react';

/**
 * Service / offering card with an icon, title and description.
 * Hover lifts gently. The core marketing building block.
 */
export function ServiceCard({ icon, title, children, footer, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--white)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-6)',
        boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        transform: hover ? 'translateY(-3px)' : 'none',
        transition: 'box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        ...style,
      }}
      {...rest}
    >
      {icon ? (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 52,
            height: 52,
            borderRadius: 'var(--radius-md)',
            background: 'var(--warm-100)',
            color: 'var(--mjo-espresso)',
            fontSize: 26,
          }}
        >
          {icon}
        </span>
      ) : null}
      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '26px',
          fontWeight: 600,
          lineHeight: 1.1,
          color: 'var(--text-strong)',
          margin: 0,
        }}
      >
        {title}
      </h4>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.65, color: 'var(--text-muted)', margin: 0, flex: 1 }}>
        {children}
      </p>
      {footer ? <div style={{ marginTop: '4px' }}>{footer}</div> : null}
    </div>
  );
}
