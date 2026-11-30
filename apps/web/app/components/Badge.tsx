import './Badge.css';

import type { JSX, ReactNode } from 'react';

export type BadgeTone = 'primary' | 'neutral' | 'celebration' | 'correct' | 'incorrect';

export function Badge({ tone = 'primary', children }: Readonly<{
  tone?: BadgeTone;
  children: ReactNode;
}>): JSX.Element {
  return <span className="badge" data-tone={tone}>{children}</span>;
}
