import type { FormEvent, JSX } from 'react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';

import { messages } from './messages';

const forgotPasswordFeedback = messages.forgotPassword.feedback;

type ForgotPasswordPreview = keyof typeof forgotPasswordFeedback;

function isForgotPasswordPreview(preview: string | undefined): preview is ForgotPasswordPreview {
  return preview !== undefined && Object.hasOwn(forgotPasswordFeedback, preview);
}

export default function ForgotPassword(): JSX.Element {
  const { preview } = useParams();
  const [isSent, setIsSent] = useState(preview === 'da-gui');
  const error = isForgotPasswordPreview(preview) ? forgotPasswordFeedback[preview] : undefined;

  function sendResetLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSent(true);
  }

  return (
    <main className="page page-account">
      <section className="account-intro">
        <div className="star-art" aria-hidden="true"><span>★</span></div>
        <h1>{messages.appName}</h1>
        <p>{messages.forgotPassword.intro}</p>
      </section>
      <section className="account-panel" aria-labelledby="account-heading">
        <h2 id="account-heading">{messages.forgotPassword.title}</h2>
        {isSent ? (
          <>
            <p className="feedback" role="status">
              {messages.forgotPassword.sent}
            </p>
            <Link className="button button-primary" to="/tai-khoan/dat-lai-mat-khau">
              {messages.forgotPassword.openSampleReset}
            </Link>
          </>
        ) : (
          <>
            <p>{messages.forgotPassword.demoNote}</p>
            {error && <p className="feedback" role="alert">{error}</p>}
            <form className="flow" onSubmit={sendResetLink}>
              <label className="field">
                {messages.common.email}
                <input type="email" autoComplete="email" placeholder={messages.common.emailPlaceholder} required />
              </label>
              <button className="button button-primary" type="submit">{messages.forgotPassword.sendLink}</button>
            </form>
          </>
        )}
        <p className="account-switch">
          {messages.forgotPassword.rememberedPassword} <Link to="/">{messages.common.signIn}</Link>
        </p>
      </section>
    </main>
  );
}
