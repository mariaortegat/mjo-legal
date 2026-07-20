import * as React from 'react';

/**
 * Composed section heading — eyebrow over a display-serif title with an
 * optional lead paragraph. Left or centre aligned; `onDark` for wine sections.
 */
export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  align?: 'left' | 'center';
  onDark?: boolean;
  maxWidth?: number;
}

export function SectionHeading(props: SectionHeadingProps): JSX.Element;
