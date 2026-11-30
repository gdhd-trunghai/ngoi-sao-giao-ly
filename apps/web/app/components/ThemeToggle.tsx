import './ThemeToggle.css';

import { Moon, Sun } from 'lucide-react';
import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import { messages } from '~/i18n/messages';
import { applyTheme, nextTheme, readTheme, type Theme } from '~/theme/theme';

const icons = { light: Sun, dark: Moon } as const satisfies Record<Theme, typeof Sun>;

export function ThemeToggle(): JSX.Element {
  const [theme, setTheme] = useState<Theme>('light');
  useEffect(() => {
    setTheme(readTheme());
  }, []);

  const Icon = icons[theme];
  const label = messages.theme.label(messages.theme.names[theme], messages.theme.names[nextTheme(theme)]);

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        const next = nextTheme(theme);
        applyTheme(next);
        setTheme(next);
      }}
    >
      <Icon aria-hidden="true" />
      <span>{messages.theme.names[theme]}</span>
    </button>
  );
}
