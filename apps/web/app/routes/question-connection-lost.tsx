import type { JSX } from 'react';

import { QuestionPage } from '~/components/QuestionPage';

export default function QuestionConnectionLost(): JSX.Element {
  return <QuestionPage isUncertain />;
}
