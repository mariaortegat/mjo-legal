import * as React from 'react';

/**
 * Base surface container — the building block for every card pattern.
 * Rounded, warm, low shadow. Wine variant for feature/contrast blocks.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'white' | 'cream' | 'wine' | 'outline';
  /** Lift + deepen shadow on hover */
  hover?: boolean;
  /** Apply default interior padding */
  padded?: boolean;
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
