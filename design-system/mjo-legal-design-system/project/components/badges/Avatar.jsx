import React from 'react';

const sizes = { sm: 34, md: 46, lg: 64 };

/**
 * Round avatar — initials on warm tones, or an image.
 */
export function Avatar({ name = '', src, size = 'md', tone = 'wine', style = {}, ...rest }) {
  const px = sizes[size] || sizes.md;
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const palette = {
    wine: { bg: 'var(--mjo-wine)', fg: 'var(--warm-50)' },
    tan: { bg: 'var(--mjo-tan)', fg: 'var(--mjo-wine-deep)' },
    cream: { bg: 'var(--warm-150)', fg: 'var(--mjo-wine-deep)' },
  }[tone] || { bg: 'var(--mjo-wine)', fg: 'var(--warm-50)' };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: px,
        height: px,
        borderRadius: '50%',
        overflow: 'hidden',
        flexShrink: 0,
        background: palette.bg,
        color: palette.fg,
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: px * 0.4,
        letterSpacing: '0.02em',
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initials || '·'
      )}
    </span>
  );
}
