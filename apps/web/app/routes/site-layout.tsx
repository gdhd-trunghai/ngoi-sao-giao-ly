import { CalendarDays, ClipboardList, Menu, Trophy, UserRound, X } from 'lucide-react';
import type { JSX } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router';

import { activityMessages } from '~/activities/activityMessages';
import { ThemeToggle } from '~/components/ThemeToggle';
import { TransitionLink, TransitionNavLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { messages } from '~/i18n/messages';

function SiteHeader({ fullName }: Readonly<{ fullName: string }>): JSX.Element {
  const menuRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    menuRef.current?.hidePopover();
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <TransitionLink className="brand" to="/ngoi-sao-giao-ly">
          <img className="brand-mark" src="/GDHD.svg" alt="" aria-hidden="true" />
          <span>{messages.appName}</span>
        </TransitionLink>
        <>
          <button
            className="site-menu-button"
            type="button"
            popoverTarget="site-menu"
            aria-label={messages.layout.mainNavigation}
            aria-controls="site-menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <div
            id="site-menu"
            className="site-menu"
            popover="auto"
            ref={menuRef}
            onToggle={(event) => setIsMenuOpen(event.currentTarget.matches(':popover-open'))}
          >
            <nav className="site-nav" aria-label={messages.layout.mainNavigation}>
              <TransitionNavLink to="/lich-hoat-dong">
                <CalendarDays aria-hidden="true" />
                <span>{activityMessages.title}</span>
              </TransitionNavLink>
              <TransitionNavLink to="/ngoi-sao-giao-ly">
                <ClipboardList aria-hidden="true" />
                <span>{messages.layout.questions}</span>
              </TransitionNavLink>
              <TransitionNavLink to="/xep-hang">
                <Trophy aria-hidden="true" />
                <span>{messages.layout.leaderboard}</span>
              </TransitionNavLink>
            </nav>
            <TransitionNavLink className="site-account" to="/nguoi-dung" title={fullName}>
              <UserRound aria-hidden="true" />
              <span>{fullName}</span>
            </TransitionNavLink>
          </div>
        </>
      </div>
    </header>
  );
}


export default function SiteLayout(): JSX.Element {
  const demo = useDemo();

  return (
    <>
      <SiteHeader fullName={demo.fullName} />
      <Outlet context={demo} />
      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>{messages.footer}</span>
          <ThemeToggle />
        </div>
      </footer>
    </>
  );
}
