import type { JSX, ReactNode } from 'react';

import { messages } from '~/i18n/messages';

export function AccountShell({ intro, title, children }: Readonly<{
  intro: string;
  title: string;
  children: ReactNode;
}>): JSX.Element {
  return (
    <main>
      <div className="page page-account">
        <section className="account-intro">
          <div className="star-art" aria-hidden="true"><span>★</span></div>
          <h1>{messages.productName}</h1>
          <p>{intro}</p>
        </section>
        <section className="account-panel" aria-labelledby="account-heading">
          <h2 id="account-heading">{title}</h2>
          {children}
        </section>
      </div>
    </main>
  );
}
