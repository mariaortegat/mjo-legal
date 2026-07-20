import * as React from 'react';

/**
 * Numbered step card for process / how-it-works sections
 * ("Paso 1 · Recibe la secuencia").
 */
export interface StepCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Eyebrow pill label, e.g. "Paso 1" */
  step: string;
  /** Card heading */
  title: string;
  /** Pill tone */
  tone?: 'wine' | 'tan' | 'sage';
  children?: React.ReactNode;
}

export function StepCard(props: StepCardProps): JSX.Element;
