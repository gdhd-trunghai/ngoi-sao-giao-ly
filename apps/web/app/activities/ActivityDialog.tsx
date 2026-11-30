import type { FormEvent, JSX, ReactNode } from 'react';
import { useEffect, useId, useRef, useState } from 'react';

import { Dialog } from '~/components/Dialog';
import { CheckboxField, FieldGroup, TextAreaField, TextField } from '~/components/Field';

import {
  type Activity, type ActivityGroup, activityGroups, type ActivityProgram, activityTime, shortDay, weekday, yearOf,
} from './activity';
import { ActivityAttendance, type AttendanceProps } from './ActivityCard';
import { activityMessages as copy } from './activityMessages';

function ActivityDialog({ title, children, onClose }: Readonly<{
  title: string;
  children: ReactNode;
  onClose: () => void;
}>): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <Dialog ref={dialog} title={title} size="md" closeLabel={copy.close} onClose={onClose}>
      {children}
    </Dialog>
  );
}

export function ActivityDetails({ onClose, ...attendance }: AttendanceProps & Readonly<{
  onClose: () => void;
}>): JSX.Element {
  const { activity } = attendance;
  const date = `${weekday(activity.day)} · ${shortDay(activity.day)}/${yearOf(activity.day)}`;
  const metadata = [date, activityTime(activity), activity.lunarDay && copy.lunarDay(activity.lunarDay)];

  return (
    <ActivityDialog title={activity.title} onClose={onClose}>
      <p className="activity-meta">{metadata.filter(Boolean).join(' · ')}</p>
      {activity.place && <p>{activity.place}</p>}
      <div className="activity-program">
        {activityGroups.map((group) => {
          const section = activity.program[group];
          if (!section) return null;
          return (
            <section className="activity-program-section" key={group}>
              <h3>{copy.groups[group]}</h3>
              <p className="activity-meta">{copy.lead} · <strong>{section.leads.join(', ') || copy.unassigned}</strong></p>
              <p className="activity-program-content">{section.content || copy.noContent}</p>
            </section>
          );
        })}
      </div>
      <ActivityAttendance {...attendance} />
    </ActivityDialog>
  );
}

const titleLimit = 120;
const placeLimit = 100;
const leadsLimit = 300;
const contentLimit = 1000;
const leadsRows = 2;
const contentRows = 3;

function ProgramFields({ group, selected, onToggle }: Readonly<{
  group: ActivityGroup;
  selected: boolean;
  onToggle: (group: ActivityGroup) => void;
}>): JSX.Element {
  const id = useId();
  return (
    <div className="activity-program-option">
      <CheckboxField label={copy.groups[group]} checked={selected} aria-controls={id}
        onChange={() => onToggle(group)} />
      <fieldset id={id} className="activity-program-fields" aria-label={copy.groups[group]}
        hidden={!selected} disabled={!selected}>
        <TextAreaField label={copy.form.leads} name={`leads-${group}`} rows={leadsRows} maxLength={leadsLimit}
          placeholder={copy.form.leadsPlaceholder} />
        <TextAreaField label={copy.form.content} name={`content-${group}`} rows={contentRows}
          maxLength={contentLimit} />
      </fieldset>
    </div>
  );
}

function readField(data: FormData, name: string): string {
  const field = data.get(name);
  return typeof field === 'string' ? field.trim() : '';
}

function readProgram(data: FormData, selected: readonly ActivityGroup[]): Activity['program'] {
  const program: Partial<Record<ActivityGroup, ActivityProgram>> = {};
  for (const group of selected) {
    program[group] = {
      leads: readField(data, `leads-${group}`).split(/\r?\n/u).map((name) => name.trim()).filter(Boolean),
      content: readField(data, `content-${group}`),
    };
  }
  return program;
}

export function AddActivityDialog({ initialDay, onAdd, onClose }: Readonly<{
  initialDay: string;
  onAdd: (activity: Omit<Activity, 'id'>) => void;
  onClose: () => void;
}>): JSX.Element {
  const [selected, setSelected] = useState<readonly ActivityGroup[]>(['all']);
  const [error, setError] = useState('');

  function toggle(group: ActivityGroup) {
    setError('');
    setSelected(selected.includes(group) ? selected.filter((item) => item !== group) : [...selected, group]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = readField(data, 'title');
    if (!title || selected.length === 0) {
      setError(title ? copy.form.missingGroup : copy.form.missingTitle);
      return;
    }
    onAdd({
      title, day: readField(data, 'day'), startTime: readField(data, 'startTime'), endTime: readField(data, 'endTime'),
      place: readField(data, 'place'), attendance: data.has('attendance'), program: readProgram(data, selected),
    });
  }

  return (
    <ActivityDialog title={copy.add} onClose={onClose}>
      <form className="flow" onSubmit={submit}>
        <TextField label={copy.form.title} name="title" maxLength={titleLimit} required />
        <TextField label={copy.form.day} name="day" type="date" defaultValue={initialDay} required />
        <div className="activity-time-fields">
          <TextField label={copy.form.startTime} name="startTime" type="time" required />
          <TextField label={copy.form.endTime} name="endTime" type="time" />
        </div>
        <TextField label={copy.form.place} name="place" maxLength={placeLimit} />
        <FieldGroup legend={copy.form.programs}>
          {activityGroups.map((group) => (
            <ProgramFields group={group} key={group} selected={selected.includes(group)} onToggle={toggle} />
          ))}
        </FieldGroup>
        <CheckboxField label={copy.form.attendance} name="attendance" defaultChecked />
        {error && <p className="feedback" role="alert">{error}</p>}
        <p className="activity-meta">{copy.session}</p>
        <button type="submit" className="button button-primary">{copy.form.submit}</button>
      </form>
    </ActivityDialog>
  );
}
