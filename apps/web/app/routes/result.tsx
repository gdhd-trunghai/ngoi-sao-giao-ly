import type { JSX } from 'react';

import { ResultView } from '~/components/ResultView';

export default function Result(): JSX.Element {
  return (
    <main className="page page-narrow">
      <ResultView />
    </main>
  );
}
