import type { FormEvent, JSX } from 'react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';

import { messages } from './messages';

const passwordMinLength = 8;

const resetPasswordFeedback = {
  'mat-khau-ngan': messages.resetPassword.feedback.tooShort(passwordMinLength),
  'mat-khau-khong-khop': messages.resetPassword.feedback.mismatch,
} as const;

type ResetPasswordPreview = keyof typeof resetPasswordFeedback;

function isResetPasswordPreview(preview: string | undefined): preview is ResetPasswordPreview {
  return preview !== undefined && Object.hasOwn(resetPasswordFeedback, preview);
}

export default function ResetPassword(): JSX.Element {
  const { preview } = useParams();
  const [isDone, setIsDone] = useState(preview === 'thanh-cong');
  const [submitError, setSubmitError] = useState<string>();
  const isExpired = preview === 'het-han';
  const error = submitError ?? (isResetPasswordPreview(preview) ? resetPasswordFeedback[preview] : undefined);

  function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('password') !== form.get('confirm')) {
      setSubmitError(resetPasswordFeedback['mat-khau-khong-khop']);
      return;
    }
    setSubmitError(undefined);
    setIsDone(true);
  }

  function renderBody(): JSX.Element {
    if (isDone) {
      return (
        <>
          <p className="feedback" role="status">{messages.resetPassword.done}</p>
          <Link className="button button-primary" to="/">{messages.common.signIn}</Link>
        </>
      );
    }
    if (isExpired) {
      return (
        <>
          <p className="feedback" role="alert">
            {messages.resetPassword.expired}
          </p>
          <Link className="button button-primary" to="/tai-khoan/quen-mat-khau">{messages.resetPassword.resend}</Link>
        </>
      );
    }
    return (
      <>
        <p>{messages.resetPassword.choosePassword(passwordMinLength)}</p>
        {error && <p className="feedback" role="alert">{error}</p>}
        <form className="flow" onSubmit={resetPassword}>
          <label className="field">
            {messages.resetPassword.newPassword}
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={passwordMinLength}
              required
            />
          </label>
          <label className="field">
            {messages.resetPassword.confirmPassword}
            <input
              name="confirm"
              type="password"
              autoComplete="new-password"
              minLength={passwordMinLength}
              required
            />
          </label>
          <button className="button button-primary" type="submit">{messages.resetPassword.submit}</button>
        </form>
      </>
    );
  }

  return (
    <main className="page page-account">
      <section className="account-intro">
        <div className="star-art" aria-hidden="true"><span>★</span></div>
        <h1>{messages.appName}</h1>
        <p>{messages.resetPassword.intro}</p>
      </section>
      <section className="account-panel" aria-labelledby="account-heading">
        <h2 id="account-heading">{messages.resetPassword.title}</h2>
        {renderBody()}
      </section>
    </main>
  );
}
