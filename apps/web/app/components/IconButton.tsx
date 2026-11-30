import './IconButton.css';

import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes, JSX } from 'react';

export function IconButton({ icon: Icon, label, variant = 'plain', ...props }: Readonly<{
  icon: LucideIcon;
  /** Accessible name; an icon-only control has no other text. */
  label: string;
  /** `primary` is a filled call-to-action; `plain` is a transparent toolbar control. */
  variant?: 'plain' | 'primary';
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children'>>): JSX.Element {
  return (
    <button className="icon-button" data-variant={variant} type="button" aria-label={label} {...props}>
      <Icon aria-hidden="true" />
    </button>
  );
}
