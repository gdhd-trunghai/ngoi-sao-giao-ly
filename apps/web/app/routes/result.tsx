import type { JSX } from 'react';

import { PackResultsView } from '~/components/PackResultsView';

export default function Result(): JSX.Element {
  return (
    <main>
      <div className="page page-narrow">
        <PackResultsView />
      </div>
    </main>
  );
}
