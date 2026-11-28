import type { JSX } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

import { ResultSummary } from './ResultSummary';

export function ResultView(): JSX.Element {
  const { answeredCount, score, isPublished, setPublished } = useDemo();

  if (answeredCount !== questions.length) {
    return (
      <section className="profile-settings flow" aria-labelledby="profile-heading">
        <h1>{messages.result.incompleteTitle}</h1>
        <p>{messages.result.incompleteDescription(answeredCount, questions.length)}</p>
        <TransitionLink className="button button-primary" to="/cau-hoi">{messages.common.backToQuestionList}</TransitionLink>
      </section>
    );
  }

  return (
    <ResultSummary
      score={score}
      isPublished={isPublished}
      leaderboardPath="/xep-hang"
      onToggleVisibility={() => setPublished(!isPublished)}
    />
  );
}
