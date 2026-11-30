import './AccountShell.css';

import type { JSX, ReactNode } from 'react';

import { messages } from '~/i18n/messages';

export function AccountShell({ title, children }: Readonly<{
  title: string;
  children: ReactNode;
}>): JSX.Element {
  return (
    <main>
      <div className="page page-account">
        <section className="account-intro">
          <img className="account-logo" src="/GDHD.svg" alt="" aria-hidden="true" />
          <h1>
            {messages.account.brandNameLines.map((line) => <span key={line} className="account-brand-line">{line}</span>)}
          </h1>
          <p>{messages.account.intro}</p>
        </section>
        <section className="account-panel" aria-labelledby="account-heading">
          <h2 id="account-heading">{title}</h2>
          {children}
        </section>
      </div>
    </main>
  );
}
