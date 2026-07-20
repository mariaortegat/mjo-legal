import React from 'react';

/**
 * Multi-line text area, matching the Input styling.
 */
export function Textarea({ label, hint, rows = 4, id, style = {}, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || (label ? `ta-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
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
      <textarea
        id={inputId}
        rows={rows}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '15px',
          color: 'var(--text-body)',
          background: 'var(--white)',
          border: `1.5px solid ${focus ? 'var(--mjo-espresso)' : 'var(--border-strong)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '13px 16px',
          outline: 'none',
          resize: 'vertical',
          lineHeight: 1.6,
          transition: 'border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)',
          boxShadow: focus ? `0 0 0 4px var(--ring)` : 'none',
        }}
        {...rest}
      />
      {hint ? (
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: 'var(--text-faint)' }}>{hint}</span>
      ) : null}
    </div>
  );
}
