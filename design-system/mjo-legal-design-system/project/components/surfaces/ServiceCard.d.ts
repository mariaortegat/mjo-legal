import * as React from 'react';

/**
 * Service / offering card — icon tile, display-serif title, body, optional footer.
 */
export interface ServiceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Icon node (e.g. a Phosphor <i>) */
  icon?: React.ReactNode;
  title: string;
  /** Optional footer node (link, button) */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export function ServiceCard(props: ServiceCardProps): JSX.Element;
