import React from 'react';
import { Eyebrow } from './Eyebrow.jsx';

/**
 * Section heading block — eyebrow + display-serif title + optional lead.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  onDark = false,
  maxWidth = 640,
  style = {},
  ...rest
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        textAlign: align,
        alignItems: align === 'center' ? 'center' : 'flex-start',
        maxWidth,
        ...style,
      }}
      {...rest}
    >
      {eyebrow ? <Eyebrow tone={onDark ? 'onDark' : 'tan'}>{eyebrow}</Eyebrow> : null}
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(32px, 4.2vw, 50px)',
          fontWeight: 500,
          lineHeight: 1.08,
          letterSpacing: '-0.01em',
          color: onDark ? 'var(--warm-50)' : 'var(--text-strong)',
          margin: 0,
        }}
      >
        {title}
      </h2>
      {lead ? (
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '18px',
            lineHeight: 1.6,
            color: onDark ? 'var(--text-on-ink-muted)' : 'var(--text-muted)',
            margin: '4px 0 0',
          }}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
