import './ConfirmDialog.css';

import type { JSX, ReactNode, Ref } from 'react';
import { useId } from 'react';

export function ConfirmDialog({ ref, title, children, actions, onClose }: Readonly<{
  ref: Ref<HTMLDialogElement>;
  title: string;
  children: ReactNode;
  actions: ReactNode;
  onClose?: () => void;
}>): JSX.Element {
  const titleId = useId();

  return (
    <dialog className="confirm-dialog" ref={ref} aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId}>{title}</h2>
      {children}
      <div className="actions">{actions}</div>
    </dialog>
  );
}
