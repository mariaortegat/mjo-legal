import React from 'react';
import { Avatar } from '../badges/Avatar.jsx';

/**
 * Testimonial / quote card with optional rating and attribution.
 */
export function TestimonialCard({ quote, name, role, src, rating = 0, variant = 'cream', style = {}, ...rest }) {
  const onWine = variant === 'wine';
  const bg = onWine ? 'var(--mjo-wine)' : variant === 'white' ? 'var(--white)' : 'var(--warm-100)';
  const quoteColor = onWine ? 'var(--text-on-ink)' : 'var(--text-strong)';
  const metaColor = onWine ? 'var(--text-on-ink-muted)' : 'var(--text-muted)';

  return (
    <figure
      style={{
        margin: 0,
        background: bg,
        border: onWine ? 'none' : '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-6)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        ...style,
      }}
      {...rest}
    >
      {rating > 0 ? (
        <div style={{ display: 'flex', gap: '3px', color: 'var(--mjo-tan)' }} aria-label={`${rating} de 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <i key={i} className={i < rating ? 'ph-fill ph-star' : 'ph ph-star'} style={{ fontSize: 16, opacity: i < rating ? 1 : 0.4 }} />
          ))}
        </div>
      ) : null}
      <blockquote
        style={{
          margin: 0,
          fontFamily: 'var(--font-display)',
          fontSize: '21px',
          fontStyle: 'italic',
          fontWeight: 500,
          lineHeight: 1.4,
          color: quoteColor,
        }}
      >
        “{quote}”
      </blockquote>
      <figcaption style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: 'auto' }}>
        <Avatar name={name} src={src} size="sm" tone={onWine ? 'tan' : 'cream'} />
        <span style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 600, color: onWine ? 'var(--warm-50)' : 'var(--text-strong)' }}>{name}</span>
          {role ? <span style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: metaColor, letterSpacing: '0.02em' }}>{role}</span> : null}
        </span>
      </figcaption>
    </figure>
  );
}
