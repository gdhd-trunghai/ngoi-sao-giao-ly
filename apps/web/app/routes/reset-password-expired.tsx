import type { JSX } from 'react';
import { Link } from 'react-router';

import { AccountShell } from '~/components/AccountShell';
import { messages } from '~/i18n/messages';

export default function ResetPasswordExpired(): JSX.Element {
  return (
    <AccountShell intro={messages.resetPassword.intro} title={messages.resetPassword.title}>
      <p className="feedback" role="alert">{messages.resetPassword.expired}</p>
      <Link className="button button-primary" to="/tai-khoan/quen-mat-khau">{messages.resetPassword.resend}</Link>
    </AccountShell>
  );
}
