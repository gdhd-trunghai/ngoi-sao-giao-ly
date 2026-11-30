import './activities.css';

import { Plus } from 'lucide-react';
import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import {
  type Activity, type ActivityGroup, canCheckIn, monthLabel, monthStart, preferredMonthDay, shiftMonth, shiftWeek,
  shortDay, sortActivities, vietnamDay, weekEnd, weekStart, yearOf,
} from '~/activities/activity';
import { CalendarToolbar, type CalendarView, MonthCalendar, WeekCalendar } from '~/activities/ActivityCalendar';
import { ActivityCard } from '~/activities/ActivityCard';
import { ActivityDetails, AddActivityDialog } from '~/activities/ActivityDialog';
import { activityMessages as copy } from '~/activities/activityMessages';
import { attendeesOf } from '~/activities/attendance';
import schedule from '~/activities/schedule.json';
import { useActivitySession } from '~/activities/useActivitySession';
import { IconButton } from '~/components/IconButton';
import { tabId, Tabs } from '~/components/Tabs';

const importedSchedule: readonly Activity[] = schedule;
const clockInterval = 1000;
const calendarPanelId = 'activity-calendar';
const viewTabs = [{ value: 'week', label: copy.week }, { value: 'month', label: copy.month }] as const;
const viewerGroup: ActivityGroup = 'youth';

export function meta(): { title: string }[] {
  return [{ title: copy.title }];
}

function useToday(): string | undefined {
  const [today, setToday] = useState<string>();
  useEffect(() => {
    const update = () => setToday(vietnamDay(new Date()));
    update();
    document.addEventListener('visibilitychange', update);
    const timer = window.setInterval(update, clockInterval);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return today;
}

function CalendarContent({ today }: Readonly<{ today: string }>): JSX.Element {
  const { session, addActivity, checkIn } = useActivitySession();
  const [view, setView] = useState<CalendarView>('week');
  const [selected, setSelected] = useState<Partial<Record<CalendarView, string>>>({});
  const [dialog, setDialog] = useState<Activity | 'add'>();
  const [notice, setNotice] = useState('');
  const activities = sortActivities([...importedSchedule, ...(session?.added ?? [])]);
  const initialDay = view === 'week' ? today : preferredMonthDay(today, activities);
  const day = selected[view] ?? initialDay;
  const start = view === 'week' ? weekStart(day) : monthStart(day);
  const currentStart = view === 'week' ? weekStart(today) : monthStart(today);
  const end = weekEnd(day);
  const label = view === 'week' ? `${shortDay(start)} – ${shortDay(end)}/${yearOf(end)}` : monthLabel(day);

  function selectDay(date: string) {
    setSelected((previous) => ({ ...previous, [view]: date }));
  }

  function shiftPeriod(amount: number) {
    const next = view === 'week' ? shiftWeek(day, amount) : preferredMonthDay(shiftMonth(day, amount), activities);
    selectDay(next);
  }

  function onCheckIn(activity: Activity) {
    if (!session || !canCheckIn(activity, vietnamDay(new Date()), viewerGroup)) return;
    checkIn(activity.id);
    setNotice(copy.checkInNotice(activity.title));
  }

  function saveActivity(activity: Omit<Activity, 'id'>) {
    addActivity({ ...activity, id: crypto.randomUUID() });
    setSelected({ week: activity.day, month: activity.day });
    setDialog(undefined);
    setNotice(copy.addNotice(activity.title));
  }

  function attendance(activity: Activity) {
    return {
      activity,
      attendees: attendeesOf(activity.id),
      isCheckedIn: session?.checkedIn.includes(activity.id) ?? false,
      canCheckIn: session !== undefined && canCheckIn(activity, today, viewerGroup),
      onCheckIn,
    };
  }

  const calendar = {
    day, today, activities,
    renderActivity: (activity: Activity) => (
      <ActivityCard {...attendance(activity)} onDetails={setDialog} showAttendance={view === 'week'} key={activity.id} />
    ),
  };

  return (
    <>
      <div className="activity-toolbar">
        <h1>{copy.title}</h1>
        <IconButton icon={Plus} label={copy.add} variant="primary" disabled={!session}
          onClick={() => setDialog('add')} />
      </div>
      <Tabs label={copy.views} panelId={calendarPanelId} tabs={viewTabs} value={view} onChange={setView} />
      <section className="flow" role="tabpanel" id={calendarPanelId} aria-labelledby={tabId(calendarPanelId, view)}>
        <CalendarToolbar label={label} view={view} isCurrent={start === currentStart}
          onReset={() => selectDay(initialDay)} onShift={shiftPeriod} />
        {view === 'week' ? <WeekCalendar {...calendar} /> : <MonthCalendar {...calendar} onSelect={selectDay} />}
      </section>
      <p className="activity-meta" role="status">{notice}</p>
      {dialog === 'add' && <AddActivityDialog initialDay={day} onAdd={saveActivity} onClose={() => setDialog(undefined)} />}
      {dialog && dialog !== 'add' && <ActivityDetails {...attendance(dialog)} onClose={() => setDialog(undefined)} />}
    </>
  );
}

export default function Activities(): JSX.Element {
  const today = useToday();
  return (
    <main aria-busy={!today}>
      <div className="page activity-page flow">
        {today ? <CalendarContent today={today} /> : <h1>{copy.title}</h1>}
      </div>
    </main>
  );
}
