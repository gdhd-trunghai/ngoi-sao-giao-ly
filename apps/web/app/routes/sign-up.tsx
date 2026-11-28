import type { JSX } from 'react';
import { Link, useParams } from 'react-router';

import { CredentialsForm } from '~/components/CredentialsForm';
import { messages } from '~/i18n/messages';

export default function SignUp(): JSX.Element {
  const { preview } = useParams();

  return (
    <CredentialsForm
      isRegistration
      preview={preview}
      footer={(
        <p className="account-switch">
          {messages.account.haveAccount} <Link to="/">{messages.account.signIn}</Link>
        </p>
      )}
    />
  );
}
