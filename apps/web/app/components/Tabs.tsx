import './Tabs.css';

import type { JSX, KeyboardEvent } from 'react';
import { useRef } from 'react';

export type TabItem<Value extends string> = Readonly<{ value: Value; label: string }>;

export function tabId(panelId: string, value: string): string {
  return `${panelId}-tab-${value}`;
}

/** Tab list with roving focus; the caller renders the `role="tabpanel"` element with `id={panelId}`. */
export function Tabs<Value extends string>({ label, panelId, tabs, value, onChange }: Readonly<{
  label: string;
  panelId: string;
  tabs: readonly TabItem<Value>[];
  value: Value;
  onChange: (value: Value) => void;
}>): JSX.Element {
  const list = useRef<HTMLDivElement>(null);

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const index = tabs.findIndex((tab) => tab.value === value);
    const last = tabs.length - 1;
    const targets: Readonly<Partial<Record<string, number>>> = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const next = tabs[target].value;
    onChange(next);
    list.current?.querySelector<HTMLButtonElement>(`[id="${tabId(panelId, next)}"]`)?.focus();
  }

  return (
    <div ref={list} className="tabs" role="tablist" aria-label={label}>
      {tabs.map((tab) => (
        <button className="tab" type="button" role="tab" id={tabId(panelId, tab.value)} aria-controls={panelId}
          aria-selected={value === tab.value} tabIndex={value === tab.value ? 0 : -1} key={tab.value}
          onClick={() => onChange(tab.value)} onKeyDown={handleKeys}>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
