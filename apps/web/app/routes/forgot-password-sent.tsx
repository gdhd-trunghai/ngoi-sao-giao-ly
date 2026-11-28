import type { JSX } from 'react';
import { Link } from 'react-router';

import { AccountShell } from '~/components/AccountShell';
import { RememberedPassword } from '~/components/RememberedPassword';
import { messages } from '~/i18n/messages';

export default function ForgotPasswordSent(): JSX.Element {
  return (
    <AccountShell intro={messages.forgotPassword.intro} title={messages.forgotPassword.title}>
      <p className="feedback" role="status">{messages.forgotPassword.sent}</p>
      <Link className="button button-primary" to="/tai-khoan/dat-lai-mat-khau">
        {messages.forgotPassword.openSampleReset}
      </Link>
      <RememberedPassword />
    </AccountShell>
  );
}
