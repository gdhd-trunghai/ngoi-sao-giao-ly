import type { JSX } from 'react';

import { LeaderboardView } from '~/components/LeaderboardView';
import { exampleLeaders } from '~/demo/leaderboard';
import { publishedExample } from '~/demo/scenes';

const leaders = [publishedExample, ...exampleLeaders];

export default function LeaderboardPublic(): JSX.Element {
  return <LeaderboardView leaders={leaders} />;
}
