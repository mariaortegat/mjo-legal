import * as React from 'react';

/**
 * Large proof statistic — display-serif number over an uppercase label.
 * Use on cream or, with `onDark`, on wine surfaces.
 */
export interface StatBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  label: string;
  align?: 'left' | 'center';
  /** Recolor for placement on a dark/wine surface */
  onDark?: boolean;
}

export function StatBlock(props: StatBlockProps): JSX.Element;
