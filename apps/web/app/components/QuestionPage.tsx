import { ArrowLeft } from 'lucide-react';
import type { JSX } from 'react';
import { useParams } from 'react-router';

import { TransitionLink } from '~/components/TransitionLink';
import { questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

import { QuestionChoices } from './QuestionChoices';
import { QuestionMarkdown } from './QuestionMarkdown';

export function QuestionPage({ isUncertain }: Readonly<{ isUncertain: boolean }>): JSX.Element {
  const { number } = useParams();
  const question = questions.find((item) => String(item.number) === number);

  if (!question) {
    return (
      <main>
        <div className="page page-narrow">
          <h1>{messages.question.notFoundTitle}</h1>
          <TransitionLink to="/ngoi-sao-giao-ly">{messages.common.backToQuestionList}</TransitionLink>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="page page-narrow">
        <div className="question-toolbar">
          <p className="question-position">{messages.question.position(question.number, questions.length)}</p>
        </div>
        <div className="question-prompt" role="heading" aria-level={1}>
          <QuestionMarkdown>{question.prompt}</QuestionMarkdown>
        </div>
        <QuestionChoices key={question.number} question={question} isUncertain={isUncertain} />
      </div>
    </main>
  );
}
