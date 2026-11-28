import type { JSX } from 'react';

import { AccountShell } from '~/components/AccountShell';
import { TransitionLink } from '~/components/TransitionLink';
import { messages } from '~/i18n/messages';

export default function ResetPasswordDone(): JSX.Element {
  return (
    <AccountShell intro={messages.resetPassword.intro} title={messages.resetPassword.title}>
      <p className="feedback" role="status">{messages.resetPassword.done}</p>
      <TransitionLink className="button button-primary" to="/">{messages.common.signIn}</TransitionLink>
    </AccountShell>
  );
}
