import type { JSX } from 'react';

import { LeaderboardView } from '~/components/LeaderboardView';
import { packResults } from '~/demo/leaderboard';

export default function LeaderboardPublic(): JSX.Element {
  return <LeaderboardView results={packResults} joinedOverride />;
}
