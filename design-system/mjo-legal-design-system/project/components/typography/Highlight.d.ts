import * as React from 'react';

/**
 * Marker-style highlight for the key words of a headline — the brand's
 * warm reinterpretation of the highlighter motif (tan / blush underlay,
 * or a solid wine chip).
 */
export interface HighlightProps extends React.HTMLAttributes<HTMLElement> {
  tone?: 'tan' | 'blush' | 'wine';
  children?: React.ReactNode;
}

export function Highlight(props: HighlightProps): JSX.Element;
