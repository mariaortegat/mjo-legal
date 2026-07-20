import * as React from 'react';

/**
 * MJO Legal primary button — warm, calm, editorial. Wine fill is the
 * default call-to-action; secondary/ghost for lower emphasis.
 *
 * @startingPoint section="Core" subtitle="Pill button, 4 variants × 3 sizes" viewport="700x220"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis */
  variant?: 'primary' | 'secondary' | 'tan' | 'ghost';
  /** Size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Icon node rendered before the label */
  iconLeft?: React.ReactNode;
  /** Icon node rendered after the label */
  iconRight?: React.ReactNode;
  /** Stretch to container width */
  fullWidth?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
