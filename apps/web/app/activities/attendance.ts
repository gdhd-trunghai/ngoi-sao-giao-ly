import attendance from './attendance.json';

const attendees: Readonly<Record<string, readonly string[]>> = attendance;

/** Names recorded as present for an activity; empty when none were recorded. */
export function attendeesOf(activityId: string): readonly string[] {
  return attendees[activityId] ?? [];
}
