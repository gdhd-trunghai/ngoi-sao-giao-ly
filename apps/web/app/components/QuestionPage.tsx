import type { JSX } from 'react';
import { Link, useParams } from 'react-router';

import { useDemo } from '~/demo/DemoContext';
import { maximumScore, questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

import { QuestionChoices } from './QuestionChoices';

export function QuestionPage({ isUncertain }: Readonly<{ isUncertain: boolean }>): JSX.Element {
  const { number } = useParams();
  const { score } = useDemo();
  const question = questions.find((item) => String(item.number) === number);

  if (!question) {
    return (
      <main className="page page-narrow">
        <h1>{messages.question.notFoundTitle}</h1>
        <Link to="/cau-hoi">{messages.common.backToQuestionList}</Link>
      </main>
    );
  }

  return (
    <main className="page page-narrow">
      <div className="page-toolbar">
        <Link to="/cau-hoi">{messages.common.questionList}</Link>
        <span><strong>{score}</strong> / {messages.common.points(maximumScore)}</span>
      </div>
      <div className="question-heading">
        <p className="eyebrow">{messages.question.heading(question.number, questions.length, question.points)}</p>
        <h1>{question.prompt}</h1>
      </div>
      <QuestionChoices key={question.number} question={question} isUncertain={isUncertain} />
    </main>
  );
}
