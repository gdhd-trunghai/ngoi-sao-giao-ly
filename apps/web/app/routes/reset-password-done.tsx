import type { JSX } from 'react';
import { Link } from 'react-router';

import { AccountShell } from '~/components/AccountShell';
import { messages } from '~/i18n/messages';

export default function ResetPasswordDone(): JSX.Element {
  return (
    <AccountShell intro={messages.resetPassword.intro} title={messages.resetPassword.title}>
      <p className="feedback" role="status">{messages.resetPassword.done}</p>
      <Link className="button button-primary" to="/">{messages.common.signIn}</Link>
    </AccountShell>
  );
}
