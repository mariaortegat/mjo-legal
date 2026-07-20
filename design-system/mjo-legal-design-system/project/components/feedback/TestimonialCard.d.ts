import * as React from 'react';

/**
 * Testimonial card — italic display-serif quote, optional star rating,
 * and avatar attribution. `wine` variant reverses onto the brand color.
 */
export interface TestimonialCardProps extends React.HTMLAttributes<HTMLElement> {
  quote: string;
  name: string;
  role?: string;
  /** Avatar image src (falls back to initials) */
  src?: string;
  /** 0–5 stars (0 hides rating) */
  rating?: number;
  variant?: 'cream' | 'white' | 'wine';
}

export function TestimonialCard(props: TestimonialCardProps): JSX.Element;
