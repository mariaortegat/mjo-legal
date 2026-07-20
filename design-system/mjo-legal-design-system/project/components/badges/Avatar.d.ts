import * as React from 'react';

/**
 * Round avatar — shows an image, or initials on a warm tone.
 */
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Full name — used to derive initials and alt text */
  name?: string;
  /** Optional image source */
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'wine' | 'tan' | 'cream';
}

export function Avatar(props: AvatarProps): JSX.Element;
