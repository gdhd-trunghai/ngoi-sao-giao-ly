import type { JSX } from 'react';

import { QuestionPage } from '~/components/QuestionPage';

export default function Question(): JSX.Element {
  return <QuestionPage isUncertain={false} />;
}
