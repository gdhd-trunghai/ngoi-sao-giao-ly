import type { JSX } from 'react';

import { LeaderboardView } from '~/components/LeaderboardView';
import { exampleLeaders } from '~/demo/leaderboard';

export default function Leaderboard(): JSX.Element {
  return <LeaderboardView leaders={exampleLeaders} />;
}
