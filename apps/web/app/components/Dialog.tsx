import './Dialog.css';

import { X } from 'lucide-react';
import type { JSX, ReactNode, Ref } from 'react';
import { useId } from 'react';

import { IconButton } from './IconButton';

export type DialogSize = 'sm' | 'md' | 'lg';

export function Dialog({ ref, title, children, actions, size = 'sm', closeLabel, onClose }: Readonly<{
  ref: Ref<HTMLDialogElement>;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  size?: DialogSize;
  /** Accessible label of the close (×) button; the button is hidden when omitted. */
  closeLabel?: string;
  onClose?: () => void;
}>): JSX.Element {
  const titleId = useId();

  return (
    <dialog className={`dialog dialog-${size}`} ref={ref} aria-labelledby={titleId} onClose={onClose}>
      <div className="dialog-head">
        <h2 id={titleId}>{title}</h2>
        {closeLabel && (
          <IconButton icon={X} label={closeLabel}
            onClick={(event) => event.currentTarget.closest('dialog')?.close()} />
        )}
      </div>
      {children}
      {actions && <div className="actions">{actions}</div>}
    </dialog>
  );
}
