import type { JSX } from 'react';

import { phaseBadge } from '~/components/PackDetailView';
import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { formatScore, packResults } from '~/demo/leaderboard';
import { type PackPhase, packPhase, type QuestionPack, questionPacks } from '~/demo/packs';
import { type PackSummary, summarizePack } from '~/demo/packSummary';
import { useDemoClock } from '~/hooks/useDemoClock';
import { messages } from '~/i18n/messages';

const clockIntervalMs = 60_000;
const iconSize = 16;

/** Open packs first, then ended ones with the most recent first; packs that have not started have no result yet. */
function packsWithResults(packs: readonly QuestionPack[], now: number): readonly QuestionPack[] {
  const phaseOrder: Record<PackPhase, number> = { open: 0, ended: 1, upcoming: 2 };
  return packs
    .filter((pack) => packPhase(pack, now) !== 'upcoming')
    .sort((first, second) => (
      phaseOrder[packPhase(first, now)] - phaseOrder[packPhase(second, now)] || second.endsAt - first.endsAt
    ));
}

export function PackResultsView(): JSX.Element {
  const { answers } = useDemo();
  const now = useDemoClock(clockIntervalMs);
  const packs = packsWithResults(questionPacks, now);

  return (
    <section className="flow" aria-labelledby="pack-results-heading">
      <h1 id="pack-results-heading">{messages.packResults.title}</h1>
      <div>
        {packs.length === 0 ? (
          <div className="empty-state flow">
            <h2>{messages.packResults.emptyTitle}</h2>
            <p>{messages.packResults.emptyDescription}</p>
          </div>
        ) : (
          packs.map((pack) => (
            <PackResultCard key={pack.id} pack={pack} summary={summarizePack(pack, answers)} now={now} />
          ))
        )}
      </div>
    </section>
  );
}

function PackResultCard({ pack, summary, now }: Readonly<{
  pack: QuestionPack;
  summary: PackSummary;
  now: number;
}>): JSX.Element {
  const phase = packPhase(pack, now);
  const { Icon, label } = phaseBadge(pack, phase, now);
  const endedResult = phase === 'ended' ? packResults.find(({ packId }) => packId === pack.id) : undefined;
  const hasQuestions = summary.questions.length > 0;
  const headingId = `${pack.id}-result-heading`;

  return (
    <article className="pack" aria-labelledby={headingId}>
      <div className="pack-title-row">
        <h2 id={headingId}>{pack.title}</h2>
        <span className="pack-badge" data-phase={phase}>
          <Icon aria-hidden="true" size={iconSize} />
          {label}
        </span>
      </div>
      <div className="pack-progress">
        <p>
          {hasQuestions
            ? messages.quizGrid.answeredCount(summary.answeredCount, summary.questions.length)
            : messages.packResults.title}
        </p>
        <p className="score">
          <strong>{formatScore(endedResult?.playerScore ?? summary.score)}</strong>
          {hasQuestions ? ` / ${messages.common.points(summary.maximumScore)}` : ` ${messages.common.points('').trim()}`}
        </p>
        {hasQuestions ? (
          <progress
            aria-label={messages.quizGrid.packProgress(pack.title)}
            value={summary.answeredCount}
            max={summary.questions.length}
          />
        ) : null}
      </div>
      <div className="actions">
        <TransitionLink className="button button-primary" to={`/ket-qua/${pack.id}`}>
          {messages.packResults.viewDetail}
        </TransitionLink>
      </div>
    </article>
  );
}
