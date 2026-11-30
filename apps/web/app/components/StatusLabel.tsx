import './StatusLabel.css';

import type { LucideIcon } from 'lucide-react';
import type { JSX, Ref } from 'react';

export type StatusTone = 'correct' | 'incorrect' | 'neutral';

/** Status as icon plus text, so colour is never the only signal. */
export function StatusLabel({ ref, icon: Icon, tone, children }: Readonly<{
  ref?: Ref<HTMLElement>;
  icon: LucideIcon;
  tone: StatusTone;
  children: string;
}>): JSX.Element {
  return (
    <strong className="status-label" data-tone={tone} ref={ref} tabIndex={ref ? -1 : undefined}>
      <Icon aria-hidden="true" />
      {children}
    </strong>
  );
}
