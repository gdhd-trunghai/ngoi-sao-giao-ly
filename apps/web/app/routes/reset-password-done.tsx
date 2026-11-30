import type { JSX } from 'react';

import { AccountShell } from '~/components/AccountShell';
import { TransitionLink } from '~/components/TransitionLink';
import { messages } from '~/i18n/messages';

export default function ResetPasswordDone(): JSX.Element {
  return (
    <AccountShell title={messages.resetPassword.doneTitle}>
      <TransitionLink className="button button-primary" to="/xac-thuc/dang-nhap">{messages.common.signIn}</TransitionLink>
    </AccountShell>
  );
}
