import { ArrowLeft } from 'lucide-react';
import type { JSX } from 'react';
import { useParams } from 'react-router';

import { TransitionLink } from '~/components/TransitionLink';
import { questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

import { QuestionChoices } from './QuestionChoices';

export function QuestionPage({ isUncertain }: Readonly<{ isUncertain: boolean }>): JSX.Element {
  const { number } = useParams();
  const question = questions.find((item) => String(item.number) === number);

  if (!question) {
    return (
      <main className="page page-narrow">
        <h1>{messages.question.notFoundTitle}</h1>
        <TransitionLink to="/ngoi-sao-giao-ly">{messages.common.backToQuestionList}</TransitionLink>
      </main>
    );
  }

  return (
    <main className="page page-narrow">
      <div className="question-toolbar">
        <TransitionLink className="question-back" to="/ngoi-sao-giao-ly">
          <ArrowLeft aria-hidden="true" size={20} />
          {messages.question.backToList}
        </TransitionLink>
        <p className="question-position">{messages.question.position(question.number, questions.length)}</p>
      </div>
      <h1 className="question-prompt">{question.prompt}</h1>
      <QuestionChoices key={question.number} question={question} isUncertain={isUncertain} />
    </main>
  );
}
