import './QuestionPackSection.css';

import { CalendarCheck, CalendarDays, Check, Clock, Lock, X } from 'lucide-react';
import type { JSX, RefObject } from 'react';
import { useRef } from 'react';

import { ConfirmDialog } from '~/components/ConfirmDialog';
import { TransitionLink } from '~/components/TransitionLink';
import { formatPackTime, formatRemaining, type QuestionPack, toCountdown } from '~/demo/packs';
import { type PackSummary, summarizePack } from '~/demo/packSummary';
import { answerStatus, questions, statusLabels } from '~/demo/questions';
import { messages } from '~/i18n/messages';

const statusIcons = { pending: null, correct: Check, incorrect: X };
const countdownDigits = 2;
const iconSize = 16;

type Answers = Readonly<Record<number, string>>;
type PackQuestion = (typeof questions)[number];

export function QuestionPackSection({ pack, answers, now, onOpenQuestion }: Readonly<{
  pack: QuestionPack;
  answers: Answers;
  now: number;
  onOpenQuestion: (number: number) => void;
}>): JSX.Element {
  const lockedRef = useRef<HTMLDialogElement>(null);
  const isUpcoming = now < pack.startsAt;
  const summary = summarizePack(pack, answers);
  const { questions: packQuestions, nextQuestion } = summary;
  const headingId = `${pack.id}-heading`;

  return (
    <section className="pack" aria-labelledby={headingId}>
      <PackHead pack={pack} now={now} isUpcoming={isUpcoming} headingId={headingId} />
      <PackProgress pack={pack} summary={summary} isUpcoming={isUpcoming} />
      <ol className="question-grid">
        {packQuestions.map((question) => (
          <li key={question.number}>
            {isUpcoming
              ? <LockedTile number={question.number} onOpen={() => lockedRef.current?.showModal()} />
              : <QuestionTile question={question} answers={answers} onOpen={() => onOpenQuestion(question.number)} />}
          </li>
        ))}
      </ol>
      {isUpcoming ? (
        <LockedPackDialog pack={pack} now={now} dialogRef={lockedRef} />
      ) : (
        <div className="actions">
          {nextQuestion ? (
            <button className="button button-primary" type="button" onClick={() => onOpenQuestion(nextQuestion.number)}>
              {summary.answeredCount === 0
                ? messages.quizGrid.start
                : messages.quizGrid.continuePack(nextQuestion.number)}
            </button>
          ) : (
            <TransitionLink className="button button-primary" to={`/ket-qua/${pack.id}`}>{messages.quizGrid.viewResult}</TransitionLink>
          )}
        </div>
      )}
    </section>
  );
}

function PackHead({ pack, now, isUpcoming, headingId }: Readonly<{
  pack: QuestionPack;
  now: number;
  isUpcoming: boolean;
  headingId: string;
}>): JSX.Element {
  const BadgeIcon = isUpcoming ? Lock : Clock;
  const badgeLabel = isUpcoming
    ? messages.quizGrid.opensIn(formatRemaining(pack.startsAt - now))
    : messages.quizGrid.phaseOpen(formatRemaining(pack.endsAt - now));

  return (
    <div className="pack-head">
      <div className="pack-title-row">
        <h2 id={headingId}><TransitionLink className="pack-title-link" to={`/ket-qua/${pack.id}`}>{pack.title}</TransitionLink></h2>
        <span className="pack-badge" data-phase={isUpcoming ? 'upcoming' : 'open'}>
          <BadgeIcon aria-hidden="true" size={iconSize} />
          {badgeLabel}
        </span>
      </div>
      <p className="pack-time">
        <span>
          <CalendarDays aria-hidden="true" size={iconSize} />
          {messages.quizGrid.startsAt}: <strong>{formatPackTime(pack.startsAt)}</strong>
        </span>
        <span>
          <CalendarCheck aria-hidden="true" size={iconSize} />
          {messages.quizGrid.endsAt}: <strong>{formatPackTime(pack.endsAt)}</strong>
        </span>
      </p>
    </div>
  );
}

function PackProgress({ pack, summary, isUpcoming }: Readonly<{
  pack: QuestionPack;
  summary: PackSummary;
  isUpcoming: boolean;
}>): JSX.Element {
  const { questions: packQuestions, answeredCount, score, maximumScore } = summary;
  const text = isUpcoming
    ? messages.quizGrid.questionCount(packQuestions.length)
    : messages.quizGrid.answeredCount(answeredCount, packQuestions.length);

  return (
    <div className="pack-progress" data-locked={isUpcoming}>
      <p>{text}</p>
      <p className="score"><strong>{score}</strong> / {messages.common.points(maximumScore)}</p>
      {isUpcoming ? null : (
        <progress
          aria-label={messages.quizGrid.packProgress(pack.title)}
          value={answeredCount}
          max={packQuestions.length}
        />
      )}
    </div>
  );
}

function QuestionTile({ question, answers, onOpen }: Readonly<{
  question: PackQuestion;
  answers: Answers;
  onOpen: () => void;
}>): JSX.Element {
  const status = answerStatus(answers[question.number], question);
  const StatusIcon = statusIcons[status];

  return (
    <button className="question-tile" type="button" onClick={onOpen} data-status={status}>
      <span className="tile-status-icon" aria-hidden="true">{StatusIcon ? <StatusIcon size={iconSize} /> : null}</span>
      <strong>{messages.quizGrid.questionTile(question.number)}</strong>
      <span>{statusLabels[status]}</span>
    </button>
  );
}

function LockedTile({ number, onOpen }: Readonly<{ number: number; onOpen: () => void }>): JSX.Element {
  return (
    <button
      className="question-tile"
      type="button"
      data-status="locked"
      aria-label={messages.quizGrid.lockedTileLabel(number)}
      onClick={onOpen}
    >
      <span className="tile-status-icon" aria-hidden="true"><Lock size={iconSize} /></span>
      <strong>{messages.quizGrid.questionTile(number)}</strong>
      <span>{messages.quizGrid.lockedTile}</span>
    </button>
  );
}

function LockedPackDialog({ pack, now, dialogRef }: Readonly<{
  pack: QuestionPack;
  now: number;
  dialogRef: RefObject<HTMLDialogElement | null>;
}>): JSX.Element {
  const { days, hours, minutes, seconds } = toCountdown(pack.startsAt - now);
  const units = [
    [days, messages.quizGrid.unit.days],
    [hours, messages.quizGrid.unit.hours],
    [minutes, messages.quizGrid.unit.minutes],
    [seconds, messages.quizGrid.unit.seconds],
  ] as const;

  return (
    <ConfirmDialog
      ref={dialogRef}
      title={messages.quizGrid.lockedTitle}
      actions={(
        <button className="button button-primary" type="button" onClick={() => dialogRef.current?.close()}>
          {messages.quizGrid.close}
        </button>
      )}
    >
      <p>{messages.quizGrid.lockedDescription(pack.title, formatPackTime(pack.startsAt))}</p>
      <div className="countdown" role="timer" aria-label={messages.quizGrid.countdownLabel}>
        {units.map(([value, label]) => (
          <div key={label}>
            <strong>{String(value).padStart(countdownDigits, '0')}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </ConfirmDialog>
  );
}
