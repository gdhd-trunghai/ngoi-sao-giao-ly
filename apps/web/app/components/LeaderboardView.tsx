import { Check, Crown, Trophy } from 'lucide-react';
import { type JSX, useState } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import {
  estimateStanding,
  formatScore,
  initialOf,
  type LeaderboardEntry,
  type PackResult,
  type RankedEntry,
  rankEntries,
  sumResults,
} from '~/demo/leaderboard';
import { endedPacks, formatPackDate, questionPacks } from '~/demo/packs';
import { useDemoClock } from '~/hooks/useDemoClock';
import { messages } from '~/i18n/messages';

const podiumSize = 3;
const clockIntervalMs = 60_000;
const iconSize = 16;
const trophySize = 20;
const crownSize = 36;
const firstQuarter = 1;
const monthsPerQuarter = 3;
const quarterCount = 4;
const vietnamOffsetHours = 7;
const msPerHour = 3_600_000;
const vietnamOffsetMs = vietnamOffsetHours * msPerHour;
type Quarter = number;
const quarters: readonly Quarter[] = Array.from({ length: quarterCount }, (_, index) => firstQuarter + index);

/** Calendar quarter of a timestamp in Vietnam time, so prerendered and hydrated output agree. */
function quarterOf(timestamp: number): Quarter {
  const month = new Date(timestamp + vietnamOffsetMs).getUTCMonth();
  return Math.floor(month / monthsPerQuarter) + firstQuarter;
}

function currentQuarter(now: number): Quarter {
  return quarterOf(now);
}

type Board = Readonly<{ leaders: readonly LeaderboardEntry[]; playerScore: number }>;

const emptyBoard: Board = { leaders: [], playerScore: 0 };

export function LeaderboardView({ results, joinedOverride }: Readonly<{
  results: readonly PackResult[];
  joinedOverride?: boolean;
}>): JSX.Element {
  const { isPublished, setPublished } = useDemo();
  const now = useDemoClock(clockIntervalMs);
  const isJoined = joinedOverride ?? isPublished;
  const [selected, setSelected] = useState<Quarter | undefined>();
  const quarter = selected ?? currentQuarter(now);
  const resultByPack = new Map(results.map((result) => [result.packId, result]));
  const packs = endedPacks(questionPacks, now).filter(({ id }) => resultByPack.has(id));

  if (results.length === 0) {
    return (
      <main>
        <div className="page page-narrow leaderboard-page">
          <div className="section-heading">
            <h1>{messages.leaderboard.title}</h1>
            <p>{messages.leaderboard.description}</p>
          </div>
          <section className="empty-state flow">
            <h2>{messages.leaderboard.emptyTitle}</h2>
            <TransitionLink to="/ngoi-sao-giao-ly">{messages.common.backToQuestionList}</TransitionLink>
          </section>
        </div>
      </main>
    );
  }

  const quarterPacks = packs.filter((pack) => quarterOf(pack.endsAt) === quarter);
  const quarterResults = quarterPacks.flatMap((pack) => resultByPack.get(pack.id) ?? []);
  const overall = sumResults(quarterResults);
  const overallEntries = rankEntries(overall.leaders, overall.playerScore, isJoined);
  const panelId = 'leaderboard-panel';

  return (
    <main>
      <LeaderboardHero
        entries={overallEntries.slice(0, podiumSize)}
        quarter={quarter}
        onSelectQuarter={setSelected}
        panelId={panelId}
      />
      <div
        className="page page-narrow leaderboard-page"
        id={panelId}
        role="tabpanel"
        aria-labelledby={`leaderboard-tab-${quarter}`}
      >
        {quarterPacks.length === 0 ? (
          <section className="empty-state flow">
            <h2>{messages.leaderboard.emptyQuarter}</h2>
          </section>
        ) : (
          <>
            <section className="flow" aria-label={messages.leaderboard.overallLabel}>
              <Standing
                board={overall}
                onToggleJoin={joinedOverride === undefined ? () => setPublished(!isPublished) : undefined}
                isJoined={isJoined}
              />
              <LeaderboardTable entries={overallEntries} />
            </section>
            <section className="flow" aria-label={messages.leaderboard.packsTitle}>
              {quarterPacks.map((pack) => (
                <PackBoard
                  key={pack.id}
                  id={pack.id}
                  title={pack.title}
                  endedOn={formatPackDate(pack.endsAt)}
                  board={resultByPack.get(pack.id) ?? emptyBoard}
                  isJoined={isJoined}
                />
              ))}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

function Standing({ board, isJoined, onToggleJoin }: Readonly<{
  board: Board;
  isJoined: boolean;
  onToggleJoin?: (() => void) | undefined;
}>): JSX.Element {
  const { rank, total } = estimateStanding(board.leaders, board.playerScore);
  const rankLabel = isJoined
    ? messages.leaderboard.standingRank(rank, total)
    : messages.leaderboard.estimatedRank(rank, total);

  return (
    <div className="standing">
      <div className="standing-main">
        <p className="standing-rank">
          <span className="standing-trophy" aria-hidden="true"><Trophy size={trophySize} /></span>
          {rankLabel}
        </p>
        <p className="score"><strong>{formatScore(board.playerScore)}</strong> {messages.common.points('').trim()}</p>
      </div>
      {onToggleJoin ? (
        <button className="result-visibility" type="button" role="switch" aria-checked={isJoined} onClick={onToggleJoin}>
          <span>{messages.leaderboard.joinLabel}</span>
          <span className="result-visibility-track" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

function PackBoard({ id, title, endedOn, board, isJoined }: Readonly<{
  id: string;
  title: string;
  endedOn: string;
  board: Board;
  isJoined: boolean;
}>): JSX.Element {
  const headingId = `${id}-leaderboard-heading`;

  return (
    <article className="pack" aria-labelledby={headingId}>
      <div className="pack-title-row">
        <h3 id={headingId} className="pack-title">{title}</h3>
        <span className="pack-badge" data-phase="ended">
          <Check aria-hidden="true" size={iconSize} />
          {messages.leaderboard.packEnded(endedOn)}
        </span>
      </div>
      <LeaderboardTable entries={rankEntries(board.leaders, board.playerScore, isJoined)} />
    </article>
  );
}

function LeaderboardHero({ entries, quarter, onSelectQuarter, panelId }: Readonly<{
  entries: readonly RankedEntry[];
  quarter: Quarter;
  onSelectQuarter: (quarter: Quarter) => void;
  panelId: string;
}>): JSX.Element {
  return (
    <section className="leaderboard-hero" aria-labelledby="leaderboard-hero-title">
      <div className="leaderboard-hero-head hero-inner">

        <div className="leaderboard-hero-title-group">
          <h1 id="leaderboard-hero-title">{messages.leaderboard.title} {messages.leaderboard.description}</h1>
          <div className="quarter-tabs" role="tablist" aria-label={messages.leaderboard.description}>
            {quarters.map((value) => (
              <button
                key={value}
                id={`leaderboard-tab-${value}`}
                className="quarter-tab"
                type="button"
                role="tab"
                aria-selected={value === quarter}
                aria-controls={panelId}
                tabIndex={value === quarter ? 0 : -1}
                onClick={() => onSelectQuarter(value)}
                onKeyDown={(event) => {
                  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
                  if (step === undefined) return;
                  event.preventDefault();
                  const next = quarters[(quarters.indexOf(value) + step + quarters.length) % quarters.length];
                  if (next === undefined) return;
                  onSelectQuarter(next);
                  document.getElementById(`leaderboard-tab-${next}`)?.focus();
                }}
              >
                {messages.leaderboard.quarter(value)}
              </button>
            ))}
          </div>
        </div>
        <span className="leaderboard-hero-label">
          <Trophy aria-hidden="true" size={iconSize} />
          {messages.leaderboard.podiumTitle}
        </span>
      </div>
      <ol key={quarter} className="podium-entries hero-inner" aria-label={messages.leaderboard.podiumTitle}>
        {entries.map((entry, index) => {
          const rank = index + 1;
          return (
            <li className="podium-entry" key={entry.name} data-rank={rank} data-current-player={entry.isPlayer}>
              <span className="visually-hidden">{messages.leaderboard.rank(rank)}</span>
              {rank === 1 ? <Crown className="podium-crown" aria-hidden="true" size={crownSize} /> : null}
              <span className="podium-avatar" aria-hidden="true">{initialOf(entry.name)}</span>
              <strong>{entry.name}</strong>
              <span className="podium-score">{messages.common.points(formatScore(entry.score))}</span>
              <span className="podium-step" aria-hidden="true">{rank}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function LeaderboardTable({ entries }: Readonly<{ entries: readonly RankedEntry[] }>): JSX.Element {
  return (
    <div className="leaderboard-sheet">
      <table className="leaderboard">
        <caption className="visually-hidden">{messages.leaderboard.tableCaption}</caption>
        <thead>
          <tr>
            <th scope="col">{messages.leaderboard.rankColumn}</th>
            <th scope="col">{messages.leaderboard.displayNameColumn}</th>
            <th scope="col">{messages.leaderboard.scoreColumn}</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => {
            const rank = index + 1;
            return (
              <tr key={entry.name} data-current-player={entry.isPlayer}>
                <td><span className="rank" data-rank={rank <= podiumSize ? rank : undefined}>{rank}</span></td>
                <th scope="row">{entry.name}</th>
                <td>{formatScore(entry.score)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
