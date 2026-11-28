import type { JSX } from 'react';

import { ResultPreview } from '~/components/ResultPreview';

export default function ResultPrivate(): JSX.Element {
  return <ResultPreview isPublished={false} />;
}
