import type { FormEvent, JSX } from 'react';
import { useParams } from 'react-router';

import { AccountShell } from '~/components/AccountShell';
import { RememberedPassword } from '~/components/RememberedPassword';
import { useTransitionNavigate } from '~/components/TransitionLink';
import { findPreviewFeedback } from '~/demo/findPreviewFeedback';
import { messages } from '~/i18n/messages';

export default function ForgotPassword(): JSX.Element {
  const { preview } = useParams();
  const navigate = useTransitionNavigate();
  const error = findPreviewFeedback(messages.forgotPassword.feedback, preview);

  function sendResetLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void navigate('/tai-khoan/quen-mat-khau/da-gui');
  }

  return (
    <AccountShell intro={messages.forgotPassword.intro} title={messages.forgotPassword.title}>
      <p>{messages.forgotPassword.demoNote}</p>
      {error && <p className="feedback" role="alert">{error}</p>}
      <form className="flow" onSubmit={sendResetLink}>
        <label className="field">
          {messages.common.email}
          <input type="email" autoComplete="email" placeholder={messages.common.emailPlaceholder} required />
        </label>
        <button className="button button-primary" type="submit">{messages.forgotPassword.sendLink}</button>
      </form>
      <RememberedPassword />
    </AccountShell>
  );
}
