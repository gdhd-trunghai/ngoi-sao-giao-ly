import type { JSX } from 'react';

import { AccountShell } from '~/components/AccountShell';
import { TransitionLink } from '~/components/TransitionLink';
import { messages } from '~/i18n/messages';

export default function ResetPasswordExpired(): JSX.Element {
  return (
    <AccountShell intro={messages.resetPassword.intro} title={messages.resetPassword.title}>
      <p className="feedback" role="alert">{messages.resetPassword.expired}</p>
      <TransitionLink className="button button-primary" to="/tai-khoan/quen-mat-khau">{messages.resetPassword.resend}</TransitionLink>
    </AccountShell>
  );
}
