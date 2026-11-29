import type { FormEvent, JSX, ReactNode } from 'react';
import { useRef } from 'react';

import { useTransitionNavigate } from '~/components/TransitionLink';
import { profileNameMaxLength, useDemo } from '~/demo/DemoContext';
import { findPreviewFeedback } from '~/demo/findPreviewFeedback';
import { messages } from '~/i18n/messages';

import { AccountShell } from './AccountShell';

export function CredentialsForm({ isRegistration, preview, footer }: Readonly<{
  isRegistration: boolean;
  preview: string | undefined;
  footer: ReactNode;
}>): JSX.Element {
  const navigate = useTransitionNavigate();
  const { setFullName } = useDemo();
  const nameInput = useRef<HTMLInputElement>(null);
  const title = isRegistration ? messages.account.createAccount : messages.account.signIn;
  const error = findPreviewFeedback(messages.account.feedback, preview);

  function enterDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isRegistration) {
      const fullName = nameInput.current?.value;
      if (fullName === undefined || !setFullName(fullName)) return;
    }
    void navigate('/ngoi-sao-giao-ly');
  }

  return (
    <AccountShell intro={messages.account.intro} title={title}>
      <p>{messages.account.sampleCredentialsNote(isRegistration)}</p>
      {error && <p className="feedback" role="alert">{error}</p>}
      <form className="flow" onSubmit={enterDemo}>
        {isRegistration && (
          <label className="field">
            {messages.common.fullName}
            <input
              ref={nameInput}
              autoComplete="name"
              placeholder={messages.account.fullNamePlaceholder}
              maxLength={profileNameMaxLength}
              pattern=".*\S.*"
              required
            />
          </label>
        )}
        <label className="field">
          {messages.common.email}
          <input type="email" autoComplete="off" placeholder={messages.common.emailPlaceholder} required />
        </label>
        <label className="field">
          {messages.account.password}
          <input
            type="password"
            autoComplete={isRegistration ? 'new-password' : 'off'}
            placeholder={messages.account.passwordPlaceholder}
            required
          />
        </label>
        <button className="button button-primary" type="submit">{title}</button>
      </form>
      {footer}
    </AccountShell>
  );
}
