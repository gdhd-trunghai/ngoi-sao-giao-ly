import type { JSX } from 'react';
import { Outlet } from 'react-router';

import { useDemo } from '~/demo/DemoContext';

export default function AuthLayout(): JSX.Element {
  return <Outlet context={useDemo()} />;
}
