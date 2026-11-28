import type { JSX } from 'react';
import { Link, useParams } from 'react-router';

import { CredentialsForm } from '~/components/CredentialsForm';
import { messages } from '~/i18n/messages';

export default function SignIn(): JSX.Element {
  const { preview } = useParams();

  return (
    <CredentialsForm
      isRegistration={false}
      preview={preview}
      footer={(
        <>
          <p className="account-switch"><Link to="/tai-khoan/quen-mat-khau">{messages.account.forgotPasswordLink}</Link></p>
          <p className="account-switch">
            {messages.account.noAccount} <Link to="/tai-khoan/dang-ky">{messages.account.signUp}</Link>
          </p>
        </>
      )}
    />
  );
}
