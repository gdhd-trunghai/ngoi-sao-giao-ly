import type { JSX } from 'react';

import { ResultPreview } from '~/components/ResultPreview';

export default function ResultPublic(): JSX.Element {
  return <ResultPreview isPublished />;
}
