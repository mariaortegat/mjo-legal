import * as React from 'react';

/**
 * Uppercase, wide-tracked eyebrow label — the brand's section signal,
 * echoing the "PROPIEDAD INTELECTUAL" lockup.
 */
export interface EyebrowProps extends React.HTMLAttributes<HTMLElement> {
  tone?: 'tan' | 'wine' | 'muted' | 'onDark';
  /** Element/tag to render */
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}

export function Eyebrow(props: EyebrowProps): JSX.Element;
