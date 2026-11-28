import type { ComponentProps, JSX } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';

export function TransitionLink(props: Omit<ComponentProps<typeof Link>, 'viewTransition'>): JSX.Element {
  return <Link {...props} viewTransition />;
}

export function TransitionNavLink(props: Omit<ComponentProps<typeof NavLink>, 'viewTransition'>): JSX.Element {
  return <NavLink {...props} viewTransition />;
}

export function useTransitionNavigate(): (to: string) => Promise<void> | void {
  const navigate = useNavigate();
  return (to) => navigate(to, { viewTransition: true });
}
