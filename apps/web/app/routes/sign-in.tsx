import type { JSX } from 'react';
import { useParams } from 'react-router';

import { CredentialsForm } from '~/components/CredentialsForm';
import { TransitionLink } from '~/components/TransitionLink';
import { messages } from '~/i18n/messages';

export default function SignIn(): JSX.Element {
  const { preview } = useParams();

  return (
    <CredentialsForm
      isRegistration={false}
      preview={preview}
      footer={(
        <>
          <p className="account-switch"><TransitionLink to="/tai-khoan/quen-mat-khau">{messages.account.forgotPasswordLink}</TransitionLink></p>
          <p className="account-switch">
            {messages.account.noAccount} <TransitionLink to="/tai-khoan/dang-ky">{messages.account.signUp}</TransitionLink>
          </p>
        </>
      )}
    />
  );
}
