import type { JSX } from 'react';

import { LeaderboardView } from '~/components/LeaderboardView';
import { packResults } from '~/demo/leaderboard';

export default function Leaderboard(): JSX.Element {
  return <LeaderboardView results={packResults} />;
}
