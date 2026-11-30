import type { JSX } from 'react';
import { useParams } from 'react-router';

import { CredentialsForm } from '~/components/CredentialsForm';
import { TransitionLink } from '~/components/TransitionLink';
import { messages } from '~/i18n/messages';

export default function SignUp(): JSX.Element {
  const { preview } = useParams();

  return (
    <CredentialsForm
      isRegistration
      preview={preview}
      footer={(
        <p className="account-switch">
          {messages.account.haveAccount} <TransitionLink to="/xac-thuc/dang-nhap">{messages.account.signIn}</TransitionLink>
        </p>
      )}
    />
  );
}
