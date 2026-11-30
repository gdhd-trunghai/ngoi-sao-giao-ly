import './PackDetailView.css';

import { CalendarCheck, CalendarDays, Check, Clock, Lock, type LucideIcon } from 'lucide-react';
import type { JSX } from 'react';
import { useParams } from 'react-router';

import { PackQuestionCard } from '~/components/PackQuestionCard';
import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { estimateStanding, packResults, type Standing } from '~/demo/leaderboard';
import {
  formatPackDate,
  formatPackTime,
  formatRemaining,
  type PackPhase,
  packPhase,
  type QuestionPack,
  questionPacks,
  toCountdown,
} from '~/demo/packs';
import { type PackSummary, summarizePack } from '~/demo/packSummary';
import { useDemoClock } from '~/hooks/useDemoClock';
import { messages } from '~/i18n/messages';

const clockIntervalMs = 1000;
const iconSize = 16;
const countdownDigits = 2;

export function PackDetailView(): JSX.Element {
  const { packId } = useParams();
  const { answers, openQuestion } = useDemo();
  const now = useDemoClock(clockIntervalMs);
  const pack = questionPacks.find(({ id }) => id === packId);

  if (!pack) {
    return (
      <main>
        <div className="page page-narrow">
          <h1>{messages.packDetail.notFoundTitle}</h1>
          <TransitionLink to="/ngoi-sao-giao-ly">{messages.common.backToQuestionList}</TransitionLink>
        </div>
      </main>
    );
  }

  const phase = packPhase(pack, now);
  const summary = summarizePack(pack, answers);
  const { nextQuestion } = summary;
  const isUpcoming = phase === 'upcoming';
  const isEnded = phase === 'ended';
  const result = packResults.find((item) => item.packId === pack.id);
  const standing = isEnded && result ? estimateStanding(result.leaders, result.playerScore) : undefined;
  const { Icon: BadgeIcon, label: badgeLabel } = phaseBadge(pack, phase, now);

  return (
    <main>
      <div className="page page-narrow pack-detail">
        <section className="pack-hero" aria-labelledby="pack-detail-heading">
          <h1 id="pack-detail-heading">{pack.title}</h1>
          <span className="pack-badge" data-phase={phase}>
            <BadgeIcon aria-hidden="true" size={iconSize} />
            {badgeLabel}
          </span>
          <p className="pack-hero-times">
            <span><CalendarDays aria-hidden="true" size={iconSize} />{messages.quizGrid.startsAt}: <strong>{formatPackTime(pack.startsAt)}</strong></span>
            <span><CalendarCheck aria-hidden="true" size={iconSize} />{messages.quizGrid.endsAt}: <strong>{formatPackTime(pack.endsAt)}</strong></span>
          </p>
        </section>
        {isUpcoming ? <UpcomingNotice startsAt={pack.startsAt} now={now} /> : (
          <PackSummaryCards pack={pack} summary={summary} standing={standing} isEnded={isEnded} />
        )}
        <section className="flow" aria-labelledby="pack-questions-heading">
          {isUpcoming ? null : <h2 id="pack-questions-heading">{messages.packDetail.questionsTitle}</h2>}
          <ol className="pack-questions">
            {summary.questions.map((question) => (
              <PackQuestionCard
                key={question.number}
                question={question}
                answer={answers[question.number]}
                isUpcoming={isUpcoming}
                isEnded={isEnded}
              />
            ))}
          </ol>
        </section>
        {!isUpcoming && !isEnded && nextQuestion ? (
          <div className="actions">
            <button className="button button-primary" type="button" onClick={() => openQuestion(nextQuestion.number)}>
              {summary.answeredCount === 0
                ? messages.quizGrid.start
                : messages.quizGrid.continuePack(nextQuestion.number)}
            </button>
          </div>
        ) : null}
      </div>
    </main>
  );
}

function UpcomingNotice({ startsAt, now }: Readonly<{ startsAt: number; now: number }>): JSX.Element {
  const { days, hours, minutes, seconds } = toCountdown(startsAt - now);
  const units = [
    [days, messages.quizGrid.unit.days],
    [hours, messages.quizGrid.unit.hours],
    [minutes, messages.quizGrid.unit.minutes],
    [seconds, messages.quizGrid.unit.seconds],
  ] as const;

  return (
    <section className="pack-lock" aria-labelledby="pack-lock-heading">
      <h2 id="pack-lock-heading">{messages.quizGrid.lockedTitle}</h2>
      <div className="countdown" role="timer" aria-label={messages.quizGrid.countdownLabel}>
        {units.map(([value, label]) => (
          <div key={label}>
            <strong>{String(value).padStart(countdownDigits, '0')}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

type PhaseBadge = Readonly<{ Icon: LucideIcon; label: string }>;

export function phaseBadge(pack: QuestionPack, phase: PackPhase, now: number): PhaseBadge {
  if (phase === 'upcoming') {
    return { Icon: Lock, label: messages.quizGrid.opensIn(formatRemaining(pack.startsAt - now)) };
  }
  if (phase === 'ended') {
    return { Icon: Check, label: messages.leaderboard.packEnded(formatPackDate(pack.endsAt)) };
  }
  return { Icon: Clock, label: messages.quizGrid.phaseOpen(formatRemaining(pack.endsAt - now)) };
}

function PackSummaryCards({ pack, summary, standing, isEnded }: Readonly<{
  pack: QuestionPack;
  summary: PackSummary;
  standing: Standing | undefined;
  isEnded: boolean;
}>): JSX.Element {
  return (
    <section className="pack-summary" aria-label={messages.packDetail.summaryLabel}>
      <div className="pack-stat">
        <small>{messages.packDetail.scoreTitle}</small>
        <b>{summary.score} <span>/ {messages.common.points(summary.maximumScore)}</span></b>
      </div>
      <div className="pack-stat">
        <small>{messages.packDetail.rankTitle}</small>
        {standing ? (
          <>
            <b>{messages.leaderboard.standingRank(standing.rank, standing.total)}</b>
            <TransitionLink to="/xep-hang">{messages.packDetail.viewLeaderboard}</TransitionLink>
          </>
        ) : (
          <>
            <b>{messages.packDetail.noRank}</b>
            <small>{isEnded ? messages.packDetail.rankUnavailable : messages.packDetail.rankPending}</small>
          </>
        )}
      </div>
      <div className="pack-stat pack-stat-wide">
        <small>{messages.quizGrid.answeredCount(summary.answeredCount, summary.questions.length)}</small>
        <progress
          aria-label={messages.quizGrid.packProgress(pack.title)}
          value={summary.answeredCount}
          max={summary.questions.length}
        />
      </div>
    </section>
  );
}
