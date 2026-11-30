import './user-layout.css';

import { ClipboardCheck, LogOut, UserCog } from 'lucide-react';
import { type JSX, useRef } from 'react';
import { Outlet, useMatch } from 'react-router';

import { ConfirmDialog } from '~/components/ConfirmDialog';
import { TransitionLink, TransitionNavLink, useTransitionNavigate } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { messages } from '~/i18n/messages';

export default function UserLayout(): JSX.Element {
  const demo = useDemo();
  const navigate = useTransitionNavigate();
  const showsResults = useMatch('/nguoi-dung') !== null;
  const confirmRef = useRef<HTMLDialogElement>(null);

  function signOut() {
    confirmRef.current?.close();
    demo.signOut();
    void navigate('/xac-thuc/dang-nhap');
  }

  return (
    <main>
      <div className="page user-page">
        <nav className="user-sidebar" aria-label={messages.user.accountNavigation}>
          <TransitionLink className="user-sidebar-item" to="/nguoi-dung" aria-current={showsResults ? 'page' : undefined}>
            <ClipboardCheck aria-hidden="true" />
            {messages.user.viewResults}
          </TransitionLink>
          <TransitionNavLink className="user-sidebar-item" to="/nguoi-dung/ho-so">
            <UserCog aria-hidden="true" />
            {messages.user.profileSettings}
          </TransitionNavLink>
          <button className="user-sidebar-item" type="button" onClick={() => confirmRef.current?.showModal()}>
            <LogOut aria-hidden="true" />
            {messages.user.signOut}
          </button>
        </nav>
        <div className="user-content">
          <Outlet context={demo} />
        </div>
        <ConfirmDialog
          ref={confirmRef}
          title={messages.user.signOutTitle}
          actions={(
            <>
              <button className="button button-secondary" type="button" onClick={() => confirmRef.current?.close()}>{messages.user.cancel}</button>
              <button className="button button-primary" type="button" onClick={signOut}>{messages.user.signOut}</button>
            </>
          )}
        >
          <p>{messages.user.signOutConfirm}</p>
        </ConfirmDialog>
      </div>
    </main>
  );
}
