import type { JSX } from 'react';
import { Link } from 'react-router';

import { messages } from '~/i18n/messages';

export function RememberedPassword(): JSX.Element {
  return (
    <p className="account-switch">
      {messages.forgotPassword.rememberedPassword} <Link to="/">{messages.common.signIn}</Link>
    </p>
  );
}
