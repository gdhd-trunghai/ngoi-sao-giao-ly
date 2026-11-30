import { useEffect, useState } from 'react';

import { type Activity, activityGroups } from './activity';

type ActivitySession = Readonly<{
  added: readonly Activity[];
  checkedIn: readonly string[];
}>;

const storageKey = 'ngoi-sao-giao-ly.activities';
const emptySession: ActivitySession = { added: [], checkedIn: [] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isProgram(value: unknown): boolean {
  return isRecord(value) && isString(value.content) && Array.isArray(value.leads) && value.leads.every(isString);
}

function isActivity(value: unknown): value is Activity {
  if (!isRecord(value) || !isRecord(value.program)) return false;
  const { day, program } = value;
  const optionalFields = [value.startTime, value.endTime, value.place, value.lunarDay];
  return isString(value.id) && isString(value.title) && isString(day) && /^\d{4}-\d{2}-\d{2}$/u.test(day)
    && Number.isFinite(Date.parse(`${day}T00:00:00Z`))
    && typeof value.attendance === 'boolean' && activityGroups.some((group) => isProgram(program[group]))
    && activityGroups.every((group) => program[group] === undefined || isProgram(program[group]))
    && optionalFields.every((field) => field === undefined || isString(field));
}

function readSession(): ActivitySession {
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved === null) return emptySession;
    const value: unknown = JSON.parse(saved);
    if (!isRecord(value)) return emptySession;
    return {
      added: Array.isArray(value.added) ? value.added.filter(isActivity) : [],
      checkedIn: Array.isArray(value.checkedIn) ? value.checkedIn.filter(isString) : [],
    };
  } catch {
    return emptySession;
  }
}

export function useActivitySession(): Readonly<{
  session: ActivitySession | undefined;
  addActivity: (activity: Activity) => void;
  checkIn: (id: string) => void;
}> {
  const [session, setSession] = useState<ActivitySession>();

  useEffect(() => setSession(readSession()), []);
  useEffect(() => {
    if (session === undefined) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(session));
    } catch {
      // Keep this demo usable when the browser blocks session storage.
    }
  }, [session]);

  function addActivity(activity: Activity) {
    setSession((previous = emptySession) => ({ ...previous, added: [...previous.added, activity] }));
  }

  function checkIn(id: string) {
    setSession((previous = emptySession) => previous.checkedIn.includes(id)
      ? previous
      : { ...previous, checkedIn: [...previous.checkedIn, id] });
  }

  return { session, addActivity, checkIn };
}
