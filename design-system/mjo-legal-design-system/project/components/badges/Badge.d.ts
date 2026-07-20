import * as React from 'react';

/**
 * Small status / category pill, in a warm tonal palette.
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color tone */
  tone?: 'wine' | 'tan' | 'neutral' | 'success' | 'warning' | 'danger' | 'solid';
  /** Show a leading status dot */
  dot?: boolean;
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
