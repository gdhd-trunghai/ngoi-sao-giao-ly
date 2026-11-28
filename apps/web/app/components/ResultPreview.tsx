import type { JSX } from 'react';
import { useNavigate } from 'react-router';

import { publishedExample } from '~/demo/scenes';

import { ResultSummary } from './ResultSummary';

export function ResultPreview({ isPublished }: Readonly<{ isPublished: boolean }>): JSX.Element {
  const navigate = useNavigate();

  return (
    <main className="page page-narrow">
      <ResultSummary
        score={publishedExample.score}
        isPublished={isPublished}
        leaderboardPath={isPublished ? '/xep-hang/cong-khai' : '/xep-hang/trong'}
        onToggleVisibility={() => void navigate(isPublished ? '/ket-qua/mau' : '/ket-qua/cong-khai')}
      />
    </main>
  );
}
