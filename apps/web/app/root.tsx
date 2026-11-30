import './app.css';

import type { JSX } from 'react';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';

import { messages } from '~/i18n/messages';

import type { Route } from './+types/root';
import { themeInitScript } from './theme/theme';

export const links: Route.LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&family=Lora:wght@700&display=swap',
  },
];

export function Layout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <html lang="vi">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{messages.pageTitle}</title>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App(): JSX.Element {
  return <Outlet />;
}

const NOT_FOUND = 404;

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps): JSX.Element {
  let message = 'Đã xảy ra lỗi';
  let details = 'Vui lòng thử lại.';
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === NOT_FOUND ? 'Không tìm thấy trang' : 'Đã xảy ra lỗi';
    if (error.status === NOT_FOUND) details = 'Trang này không tồn tại.';
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
