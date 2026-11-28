import type { JSX } from 'react';
import { Link, useParams } from 'react-router';

import { messages } from '../i18n/messages';
import { useDemo } from './DemoLayout';
import { publishedExample } from './scenes';

const exampleLeaders: readonly Readonly<{ name: string; score: number }>[] = [
  { name: messages.exampleLeaders.first, score: 7.5 },
  { name: messages.exampleLeaders.second, score: 7.25 },
  { name: messages.exampleLeaders.third, score: 7.25 },
];

const scoreFormat = new Intl.NumberFormat(messages.locale);
const podiumSize = 3;

export default function Leaderboard(): JSX.Element {
  const { mode } = useParams();
  const isGuest = mode === 'khach';
  const { isPublished, score } = useDemo();
  const leaders = mode === 'trong' ? [] : [...exampleLeaders];
  if (mode === 'cong-khai') leaders.unshift(publishedExample);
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

      {!isGuest && entries.length > 0 && (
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
                    <span className="podium-score">{messages.common.points(scoreFormat.format(entry.score))}</span>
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
                  <tr><th scope="col">{messages.leaderboard.rankColumn}</th><th scope="col">{messages.leaderboard.displayNameColumn}</th><th scope="col">{messages.leaderboard.scoreColumn}</th></tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => (
                    <tr key={entry.name} data-current-player={entry === playerEntry}>
                      <td><span className="rank">{index + 1}</span></td>
                      <th scope="row">{entry.name}</th>
                      <td>{scoreFormat.format(entry.score)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
      {!isGuest && entries.length === 0 && (
        <section className="empty-state flow">
          <h2>{messages.leaderboard.emptyTitle}</h2>
          <p>{messages.leaderboard.emptyDescription}</p>
          <Link to="/cau-hoi">{messages.common.backToQuestionList}</Link>
        </section>
      )}
    </main>
  );
}
