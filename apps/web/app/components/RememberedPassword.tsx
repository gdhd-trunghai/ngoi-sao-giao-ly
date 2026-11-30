import type { JSX } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { messages } from '~/i18n/messages';

export function RememberedPassword(): JSX.Element {
  return (
    <p className="account-switch">
      {messages.forgotPassword.rememberedPassword} <TransitionLink to="/xac-thuc/dang-nhap">{messages.common.signIn}</TransitionLink>
    </p>
  );
}
