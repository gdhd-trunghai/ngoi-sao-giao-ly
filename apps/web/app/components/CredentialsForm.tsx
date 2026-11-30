import type { FormEvent, JSX, ReactNode } from 'react';
import { useRef } from 'react';

import { useTransitionNavigate } from '~/components/TransitionLink';
import { profileNameMaxLength, useDemo } from '~/demo/DemoContext';
import { findPreviewFeedback } from '~/demo/findPreviewFeedback';
import { messages } from '~/i18n/messages';

import { AccountShell } from './AccountShell';

export function CredentialsForm({ isRegistration, preview, passwordAction, footer }: Readonly<{
  isRegistration: boolean;
  preview: string | undefined;
  passwordAction?: ReactNode;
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
    <AccountShell title={title}>
      <p>{messages.account.storageNote}</p>
      {error && <p className="feedback" role="alert">{error}</p>}
      <form className="flow" onSubmit={enterDemo}>
        {isRegistration && (
          <label className="field">
            {messages.common.fullName}
            <input
              ref={nameInput}
              autoComplete="name"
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
        <div className="field">
          <div className="field-label-row">
            <label htmlFor="password">{messages.account.password}</label>
            {passwordAction}
          </div>
          <input
            id="password"
            type="password"
            autoComplete={isRegistration ? 'new-password' : 'off'}
            required
          />
        </div>
        <button className="button button-primary" type="submit">{title}</button>
      </form>
      {footer}
    </AccountShell>
  );
}
