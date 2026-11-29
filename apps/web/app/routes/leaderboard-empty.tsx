import type { JSX } from 'react';

import { LeaderboardView } from '~/components/LeaderboardView';

export default function LeaderboardEmpty(): JSX.Element {
  return <LeaderboardView results={[]} />;
}
