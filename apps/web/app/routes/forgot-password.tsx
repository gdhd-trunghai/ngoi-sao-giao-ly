import type { FormEvent, JSX } from 'react';
import { useParams } from 'react-router';

import { AccountShell } from '~/components/AccountShell';
import { TextField } from '~/components/Field';
import { RememberedPassword } from '~/components/RememberedPassword';
import { useTransitionNavigate } from '~/components/TransitionLink';
import { findPreviewFeedback } from '~/demo/findPreviewFeedback';
import { messages } from '~/i18n/messages';

export default function ForgotPassword(): JSX.Element {
  const { preview } = useParams();
  const navigate = useTransitionNavigate();
  const error = findPreviewFeedback(messages.forgotPassword.feedback, preview);

  function continuePasswordReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void navigate('/xac-thuc/quen-mat-khau/da-gui');
  }

  return (
    <AccountShell title={messages.forgotPassword.title}>
      {error && <p className="feedback" role="alert">{error}</p>}
      <form className="flow" onSubmit={continuePasswordReset}>
        <TextField label={messages.common.email} type="email" autoComplete="email"
          placeholder={messages.common.emailPlaceholder} required />
        <button className="button button-primary" type="submit">{messages.forgotPassword.continue}</button>
      </form>
      <RememberedPassword />
    </AccountShell>
  );
}
