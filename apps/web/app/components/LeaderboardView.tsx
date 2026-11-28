import type { JSX } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { formatScore, type LeaderboardEntry } from '~/demo/leaderboard';
import { messages } from '~/i18n/messages';

const podiumSize = 3;

export function LeaderboardView({ leaders }: Readonly<{ leaders: readonly LeaderboardEntry[] }>): JSX.Element {
  const { isPublished, score } = useDemo();
  const playerEntry = { name: messages.examplePlayerName, score };
  const entries = isPublished
    ? [...leaders, playerEntry].sort((first, second) => second.score - first.score)
    : leaders;

  return (
    <main className="page page-narrow">
      <div className="section-heading">
        <h1>{messages.leaderboard.title}</h1>
        <p>{messages.leaderboard.description}</p>
      </div>
      {entries.length > 0 ? (
        <div className="flow leaderboard-layout">
          <section className="leaderboard-podium flow" aria-labelledby="podium-heading">
            <h2 id="podium-heading" className="podium-heading">{messages.leaderboard.podiumTitle}</h2>
            <ol className="podium-entries">
              {entries.slice(0, podiumSize).map((entry, index) => {
                const rank = index + 1;
                return (
                  <li className="podium-entry" key={entry.name} data-rank={rank}>
                    <span className="visually-hidden">{messages.leaderboard.rank(rank)}</span>
                    <strong>{entry.name}</strong>
                    <span className="podium-score">{messages.common.points(formatScore(entry.score))}</span>
                    <span className="podium-step" aria-hidden="true">{rank}</span>
                  </li>
                );
              })}
            </ol>
          </section>
          <section className="flow" aria-labelledby="standings-heading">
            <h2 id="standings-heading">{messages.leaderboard.allRanksTitle}</h2>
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
                  {entries.map((entry, index) => (
                    <tr key={entry.name} data-current-player={entry === playerEntry}>
                      <td><span className="rank">{index + 1}</span></td>
                      <th scope="row">{entry.name}</th>
                      <td>{formatScore(entry.score)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      ) : (
        <section className="empty-state flow">
          <h2>{messages.leaderboard.emptyTitle}</h2>
          <p>{messages.leaderboard.emptyDescription}</p>
          <TransitionLink to="/cau-hoi">{messages.common.backToQuestionList}</TransitionLink>
        </section>
      )}
    </main>
  );
}
