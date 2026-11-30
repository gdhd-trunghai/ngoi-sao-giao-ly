import type { JSX, ReactNode } from 'react';

export function SectionHeading({ title, children }: Readonly<{ title: string; children?: ReactNode }>): JSX.Element {
  return (
    <div className="section-heading">
      <h1>{title}</h1>
      {children}
    </div>
  );
}
