import React from 'react';

/**
 * Text input with floating label-style eyebrow and warm focus ring.
 */
export function Input({
  label,
  hint,
  error,
  iconLeft,
  type = 'text',
  id,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || (label ? `in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error
    ? 'var(--danger)'
    : focus
    ? 'var(--mjo-espresso)'
    : 'var(--border-strong)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', ...style }}>
      {label ? (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: 'var(--white)',
          border: `1.5px solid ${borderColor}`,
          borderRadius: 'var(--radius-md)',
          padding: '0 16px',
          transition: 'border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)',
          boxShadow: focus ? `0 0 0 4px var(--ring)` : 'none',
        }}
      >
        {iconLeft ? (
          <span style={{ display: 'inline-flex', color: 'var(--text-faint)', fontSize: '18px' }}>{iconLeft}</span>
        ) : null}
        <input
          id={inputId}
          type={type}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'var(--font-sans)',
            fontSize: '15px',
            color: 'var(--text-body)',
            padding: '13px 0',
            minWidth: 0,
          }}
          {...rest}
        />
      </div>
      {error ? (
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: 'var(--danger)' }}>{error}</span>
      ) : hint ? (
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: 'var(--text-faint)' }}>{hint}</span>
      ) : null}
    </div>
  );
}
