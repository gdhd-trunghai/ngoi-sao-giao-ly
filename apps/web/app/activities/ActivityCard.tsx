import { Check } from 'lucide-react';
import type { JSX } from 'react';
import { useEffect, useRef } from 'react';

import { Badge } from '~/components/Badge';
import { Card } from '~/components/Card';
import { StatusLabel } from '~/components/StatusLabel';

import { type Activity, activityGroups, activityTime } from './activity';
import { activityMessages as copy } from './activityMessages';

export type AttendanceProps = Readonly<{
  activity: Activity;
  attendees: readonly string[];
  isCheckedIn: boolean;
  canCheckIn: boolean;
  onCheckIn: (activity: Activity) => void;
}>;

export function ActivityAttendance({
  activity, attendees, isCheckedIn, canCheckIn, onCheckIn,
}: AttendanceProps): JSX.Element | null {
  const status = useRef<HTMLElement>(null);
  const isAwaitingCheckIn = useRef(false);
  useEffect(() => {
    if (!isCheckedIn || !isAwaitingCheckIn.current) return;
    status.current?.focus();
    isAwaitingCheckIn.current = false;
  }, [isCheckedIn]);

  if (!isCheckedIn && !canCheckIn && attendees.length === 0) return null;
  return (
    <footer className="activity-attendance">
      <div className="activity-attendees">
        <span>{copy.present(attendees.length + Number(isCheckedIn))}</span>
      </div>
      {isCheckedIn ? <StatusLabel ref={status} icon={Check} tone="correct">{copy.checkedIn}</StatusLabel> : (
        <button className="button button-primary" type="button" aria-label={copy.checkInLabel(activity.title)}
          onClick={() => { isAwaitingCheckIn.current = true; onCheckIn(activity); }}>
          {copy.checkIn}
        </button>
      )}
    </footer>
  );
}

function ActivityLead({ activity }: Readonly<{ activity: Activity }>): JSX.Element {
  const groups = activityGroups.filter((group) => activity.program[group]);
  const leadProgram = activity.program.all ?? (groups.length === 1 ? activity.program[groups[0]] : undefined);
  if (!leadProgram) return <span className="activity-meta">{copy.byGroup}</span>;
  const heading = groups.length > 1 ? copy.commonLead : copy.lead;
  return (
    <span className="activity-meta">
      {heading}: <strong>{leadProgram.leads.join(', ') || copy.unassigned}</strong>
    </span>
  );
}

export function ActivityCard({ onDetails, showAttendance, ...attendance }: AttendanceProps & Readonly<{
  onDetails: (activity: Activity) => void;
  showAttendance: boolean;
}>): JSX.Element {
  const { activity } = attendance;
  const scope = activity.program.all ? [copy.groups.all]
    : activityGroups.filter((group) => activity.program[group]).map((group) => copy.groups[group]);
  const time = activityTime(activity);

  return (
    <Card as="article" raised tone={attendance.isCheckedIn ? 'correct' : 'neutral'} className="activity-card">
      <button className="activity-card-details" type="button" onClick={() => onDetails(activity)}>
        <span className="activity-card-head">
          <span className="activity-scope">
            {scope.map((name) => <Badge key={name}>{name}</Badge>)}
          </span>
          <strong>{activity.title}</strong>
        </span>
        <span className="activity-card-meta">
          {time && <span className="activity-meta">{time}</span>}
          <ActivityLead activity={activity} />
        </span>
      </button>
      {showAttendance && <ActivityAttendance {...attendance} />}
    </Card>
  );
}
