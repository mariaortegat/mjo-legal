import * as React from 'react';

/**
 * Outlined keyword / category tag — service areas, filters, metadata chips.
 */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Filled (selected) state */
  active?: boolean;
  /** Leading icon node */
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export function Tag(props: TagProps): JSX.Element;
