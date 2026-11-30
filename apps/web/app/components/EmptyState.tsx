import type { JSX, ReactNode } from 'react';

export function EmptyState({ title, children }: Readonly<{ title?: string; children?: ReactNode }>): JSX.Element {
  return (
    <div className="empty-state flow">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}
