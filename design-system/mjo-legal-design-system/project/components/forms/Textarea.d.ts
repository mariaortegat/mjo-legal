import * as React from 'react';

/**
 * Multi-line text area matching Input — same label, focus ring and warmth.
 */
export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'style'> {
  label?: string;
  hint?: string;
  rows?: number;
  style?: React.CSSProperties;
}

export function Textarea(props: TextareaProps): JSX.Element;
