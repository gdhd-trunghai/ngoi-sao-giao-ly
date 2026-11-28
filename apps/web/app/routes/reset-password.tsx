import type { FormEvent, JSX } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router';

import { AccountShell } from '~/components/AccountShell';
import { useTransitionNavigate } from '~/components/TransitionLink';
import { findPreviewFeedback } from '~/demo/findPreviewFeedback';
import { messages } from '~/i18n/messages';

const passwordMinLength = 8;

const resetPasswordFeedback = {
  'mat-khau-ngan': messages.resetPassword.feedback.tooShort(passwordMinLength),
  'mat-khau-khong-khop': messages.resetPassword.feedback.mismatch,
} as const;

export default function ResetPassword(): JSX.Element {
  const { preview } = useParams();
  const navigate = useTransitionNavigate();
  const [submitError, setSubmitError] = useState<string>();
  const error = submitError ?? findPreviewFeedback(resetPasswordFeedback, preview);

  function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('password') !== form.get('confirm')) {
      setSubmitError(resetPasswordFeedback['mat-khau-khong-khop']);
      return;
    }
    void navigate('/tai-khoan/dat-lai-mat-khau/thanh-cong');
  }

  return (
    <AccountShell intro={messages.resetPassword.intro} title={messages.resetPassword.title}>
      <p>{messages.resetPassword.choosePassword(passwordMinLength)}</p>
      {error && <p className="feedback" role="alert">{error}</p>}
      <form className="flow" onSubmit={resetPassword}>
        <label className="field">
          {messages.resetPassword.newPassword}
          <input name="password" type="password" autoComplete="new-password" minLength={passwordMinLength} required />
        </label>
        <label className="field">
          {messages.resetPassword.confirmPassword}
          <input name="confirm" type="password" autoComplete="new-password" minLength={passwordMinLength} required />
        </label>
        <button className="button button-primary" type="submit">{messages.resetPassword.submit}</button>
      </form>
    </AccountShell>
  );
}
