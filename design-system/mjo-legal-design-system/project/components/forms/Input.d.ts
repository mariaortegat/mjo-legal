import * as React from 'react';

/**
 * Single-line text input with an uppercase eyebrow label and warm
 * wine focus ring. Supports hint / error states and a leading icon.
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  /** Uppercase eyebrow label above the field */
  label?: string;
  /** Helper text below the field */
  hint?: string;
  /** Error message (overrides hint, turns the field red) */
  error?: string;
  /** Leading icon node */
  iconLeft?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Input(props: InputProps): JSX.Element;
