import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { JSX } from 'react';
import { useRef } from 'react';

import { Card } from '~/components/Card';
import { EmptyState } from '~/components/EmptyState';
import { IconButton } from '~/components/IconButton';

import { type Activity, calendarDays, dayNumber, isSunday, shortDay, weekday, weekEnd, weekStart } from './activity';
import { activityMessages as copy } from './activityMessages';

export type CalendarView = 'week' | 'month';

export function CalendarToolbar({ label, view, isCurrent, onShift, onReset }: Readonly<{
  label: string;
  view: CalendarView;
  isCurrent: boolean;
  onShift: (amount: number) => void;
  onReset: () => void;
}>): JSX.Element {
  const heading = useRef<HTMLHeadingElement>(null);
  const names = copy.period[view];
  return (
    <div className="activity-toolbar">
      <h2 ref={heading} tabIndex={-1}>{label}</h2>
      <div className="activity-calendar-nav">
        <IconButton icon={ChevronLeft} label={names.previous} onClick={() => onShift(-1)} />
        <IconButton icon={RotateCcw} label={names.current} title={names.current} disabled={isCurrent}
          onClick={() => { onReset(); heading.current?.focus(); }} />
        <IconButton icon={ChevronRight} label={names.next} onClick={() => onShift(1)} />
      </div>
    </div>
  );
}

type ViewProps = Readonly<{
  day: string;
  today: string;
  activities: readonly Activity[];
  renderActivity: (activity: Activity) => JSX.Element;
}>;

function groupByDay(activities: readonly Activity[]): Map<string, Activity[]> {
  const days = new Map<string, Activity[]>();
  for (const activity of activities) {
    const day = days.get(activity.day);
    if (day) day.push(activity);
    else days.set(activity.day, [activity]);
  }
  return days;
}

export function WeekCalendar({ day, today, activities, renderActivity }: ViewProps): JSX.Element {
  const start = weekStart(day);
  const end = weekEnd(day);
  const days = groupByDay(activities.filter((activity) => activity.day >= start && activity.day <= end));
  const next = activities.find((activity) => activity.day >= today);
  if (days.size === 0) return (
    <div className="flow">
      <EmptyState>{copy.noWeek}</EmptyState>
      {next && (
        <section className="activity-day-list">
          <h3>{copy.upcoming} · {shortDay(next.day)}</h3>
          {renderActivity(next)}
        </section>
      )}
    </div>
  );

  return (
    <div className="activity-days">
      {[...days].map(([date, entries]) => (
        <section className="activity-day-list" aria-labelledby={`activity-day-${date}`} key={date}>
          <h3 id={`activity-day-${date}`}>{weekday(date)} · {shortDay(date)}</h3>
          {entries.map(renderActivity)}
        </section>
      ))}
    </div>
  );
}

export function MonthCalendar({ day, today, activities, renderActivity, onSelect }: ViewProps & Readonly<{
  onSelect: (day: string) => void;
}>): JSX.Element {
  const days = groupByDay(activities);
  const entries = days.get(day);
  return (
    <div className="activity-month">
      <Card className="activity-month-grid">
        {copy.weekdays.map((name) => <span className="activity-weekday" key={name}>{name}</span>)}
        {calendarDays(day).map((date, index) => {
          if (!date) return <span key={`empty-${index}`} aria-hidden="true" />;
          const count = days.get(date)?.length ?? 0;
          return (
            <button className={`activity-date${isSunday(date) ? ' activity-sunday' : ''}`} type="button" key={date}
              aria-label={`${shortDay(date)}, ${copy.count(count)}`} aria-pressed={date === day}
              aria-current={date === today ? 'date' : undefined} onClick={() => onSelect(date)}>
              {dayNumber(date)}
              {count > 0 && <span className="activity-date-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </Card>
      <section className="activity-day-list" aria-labelledby="selected-activity-day">
        <h3 id="selected-activity-day">{weekday(day)} · {shortDay(day)}</h3>
        {entries ? entries.map(renderActivity) : <EmptyState>{copy.noDay}</EmptyState>}
      </section>
    </div>
  );
}
