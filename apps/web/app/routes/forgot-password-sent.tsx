import type { JSX } from 'react';

import { AccountShell } from '~/components/AccountShell';
import { RememberedPassword } from '~/components/RememberedPassword';
import { TransitionLink } from '~/components/TransitionLink';
import { messages } from '~/i18n/messages';

export default function ForgotPasswordSent(): JSX.Element {
  return (
    <AccountShell intro={messages.forgotPassword.intro} title={messages.forgotPassword.title}>
      <p className="feedback" role="status">{messages.forgotPassword.sent}</p>
      <TransitionLink className="button button-primary" to="/tai-khoan/dat-lai-mat-khau">
        {messages.forgotPassword.openSampleReset}
      </TransitionLink>
      <RememberedPassword />
    </AccountShell>
  );
}
