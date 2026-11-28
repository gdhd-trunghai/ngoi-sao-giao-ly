import type { JSX } from 'react';

import { messages } from '~/i18n/messages';

export default function LeaderboardGuest(): JSX.Element {
  return (
    <main className="page page-narrow">
      <div className="section-heading">
        <h1>{messages.leaderboard.title}</h1>
        <p>{messages.leaderboard.description}</p>
      </div>
    </main>
  );
}
