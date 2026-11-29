import type { JSX } from 'react';

import { PackResultsView } from '~/components/PackResultsView';

export default function Result(): JSX.Element {
  return (
    <main className="page page-narrow">
      <PackResultsView />
    </main>
  );
}
