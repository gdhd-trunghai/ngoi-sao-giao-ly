import './Card.css';

import type { JSX, ReactNode } from 'react';

export type CardTone = 'neutral' | 'primary' | 'correct' | 'incorrect';

export function Card({ as: Tag = 'div', raised = false, tone = 'neutral', className, children }: Readonly<{
  as?: 'div' | 'article' | 'section';
  /** Adds the small paper shadow used by sheets and stat cards. */
  raised?: boolean;
  /** Status colour of the edge; pair it with a label or icon, never colour alone. */
  tone?: CardTone;
  className?: string;
  children: ReactNode;
}>): JSX.Element {
  return (
    <Tag className={className ? `card ${className}` : 'card'} data-raised={raised || undefined} data-tone={tone}>
      {children}
    </Tag>
  );
}
