import type { JSX } from 'react';
import type { FormEvent } from 'react';
import { useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import { profileNameMaxLength, useDemo } from './DemoLayout';
import { messages } from './messages';

const accountFeedback = messages.account.feedback;

type AccountPreview = keyof typeof accountFeedback;

function isAccountPreview(preview: string | undefined): preview is AccountPreview {
  return preview !== undefined && Object.hasOwn(accountFeedback, preview);
}

export default function Account(): JSX.Element {
  const { mode, preview } = useParams();
  const navigate = useNavigate();
  const { setFullName } = useDemo();
  const nameInput = useRef<HTMLInputElement>(null);
  const isRegistration = mode === 'dang-ky';
  const title = isRegistration ? messages.account.createAccount : messages.account.signIn;
  const error = isAccountPreview(preview) ? accountFeedback[preview] : undefined;

  function enterDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isRegistration) {
      const fullName = nameInput.current?.value;
      if (fullName === undefined || !setFullName(fullName)) return;
    }
    void navigate('/cau-hoi');
  }

  return (
    <main className="page page-account">
      <section className="account-intro">
        <div className="star-art" aria-hidden="true"><span>★</span></div>
        <h1>{messages.appName}</h1>
        <p>{messages.account.intro}</p>
      </section>
      <section className="account-panel" aria-labelledby="account-heading">
        <h2 id="account-heading">{title}</h2>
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
        {!isRegistration && (
          <p className="account-switch"><Link to="/tai-khoan/quen-mat-khau">{messages.account.forgotPasswordLink}</Link></p>
        )}
        <p className="account-switch">
          {isRegistration ? messages.account.haveAccount : messages.account.noAccount}{' '}
          <Link to={isRegistration ? '/' : '/tai-khoan/dang-ky'}>
            {isRegistration ? messages.account.signIn : messages.account.signUp}
          </Link>
        </p>
      </section>
    </main>
  );
}
