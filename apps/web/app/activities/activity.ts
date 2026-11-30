export const activityGroups = ['all', 'children', 'juniors', 'youth'] as const;
export type ActivityGroup = (typeof activityGroups)[number];
export type ActivityProgram = Readonly<{ leads: readonly string[]; content: string }>;

export type Activity = Readonly<{
  id: string;
  day: string;
  title: string;
  startTime?: string;
  endTime?: string;
  lunarDay?: string;
  place?: string;
  attendance: boolean;
  program: Readonly<Partial<Record<ActivityGroup, ActivityProgram>>>;
}>;

const daysPerWeek = 7;
const lastDayOffset = daysPerWeek - 1;
const dayFormatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', timeZone: 'UTC' });

export function vietnamDay(now: Date): string {
  return dayFormatter.format(now);
}

function dateOf(day: string): Date {
  return new Date(`${day}T00:00:00Z`);
}

function dateKey(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function shiftDay(day: string, amount: number): string {
  const date = dateOf(day);
  date.setUTCDate(date.getUTCDate() + amount);
  return dateKey(date);
}

export function weekStart(day: string): string {
  return shiftDay(day, -((dateOf(day).getUTCDay() + lastDayOffset) % daysPerWeek));
}

export function weekEnd(day: string): string {
  return shiftDay(weekStart(day), lastDayOffset);
}

export function shiftWeek(day: string, amount: number): string {
  return shiftDay(day, amount * daysPerWeek);
}

export function monthStart(day: string): string {
  const date = dateOf(day);
  date.setUTCDate(1);
  return dateKey(date);
}

export function shiftMonth(day: string, amount: number): string {
  const date = dateOf(monthStart(day));
  date.setUTCMonth(date.getUTCMonth() + amount);
  return dateKey(date);
}

export function calendarDays(day: string): readonly (string | null)[] {
  const start = monthStart(day);
  const end = shiftMonth(start, 1);
  const days: (string | null)[] = [];
  for (let cursor = weekStart(start); cursor < end; cursor = shiftDay(cursor, 1)) {
    days.push(cursor < start ? null : cursor);
  }
  return days;
}

export function dayNumber(day: string): number {
  return dateOf(day).getUTCDate();
}

export function isSunday(day: string): boolean {
  return dateOf(day).getUTCDay() === 0;
}

export function weekday(day: string): string {
  return weekdayFormatter.format(dateOf(day));
}

export function shortDay(day: string): string {
  const [, month, date] = day.split('-');
  return `${date}/${month}`;
}

export function yearOf(day: string): number {
  return dateOf(day).getUTCFullYear();
}

export function monthLabel(day: string): string {
  const [year, month] = day.split('-');
  return `Tháng ${Number(month)}/${year}`;
}

export function preferredMonthDay(day: string, activities: readonly Activity[]): string {
  const start = monthStart(day);
  const end = shiftMonth(start, 1);
  const scheduled = activities.filter((activity) => activity.day >= start && activity.day < end);
  return scheduled.find((activity) => activity.day >= day)?.day ?? scheduled.at(-1)?.day ?? day;
}

export function activityTime({ startTime, endTime }: Activity): string | undefined {
  if (!startTime || !endTime) return startTime;
  return `${startTime}–${endTime}${endTime < startTime ? ' hôm sau' : ''}`;
}

export function sortActivities(activities: readonly Activity[]): Activity[] {
  return [...activities].sort((first, second) => first.day.localeCompare(second.day)
    || (first.startTime ?? '').localeCompare(second.startTime ?? ''));
}

export function canCheckIn(activity: Activity, today: string, viewerGroup: ActivityGroup): boolean {
  return activity.attendance && activity.day === today
    && Boolean(activity.program.all ?? activity.program[viewerGroup]);
}
