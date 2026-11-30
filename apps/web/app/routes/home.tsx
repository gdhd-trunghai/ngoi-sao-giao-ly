import type { JSX } from 'react';
import { redirect } from 'react-router';

export function clientLoader(): Response {
  return redirect('/xac-thuc/dang-nhap');
}

export function HydrateFallback(): JSX.Element {
  return <main />;
}

export default function Home(): null {
  return null;
}
