import { Check, Lock, X } from 'lucide-react';
import type { JSX } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { answerStatus, questions, statusLabels } from '~/demo/questions';
import { messages } from '~/i18n/messages';

import { QuestionMarkdown } from './QuestionMarkdown';

type Question = (typeof questions)[number];

const statusIcons = { pending: null, correct: Check, incorrect: X };
const iconSize = 16;

/** Correct answers show for wrong answers, and for unanswered ones once the pack has ended. */
export function PackQuestionCard({ question, answer, isUpcoming, isEnded }: Readonly<{
  question: Question;
  answer: string | undefined;
  isUpcoming: boolean;
  isEnded: boolean;
}>): JSX.Element {
  const status = answerStatus(answer, question);
  const label = isUpcoming ? messages.quizGrid.lockedTile : statusLabels[status];
  const points = status === 'correct' ? messages.packDetail.earned(question.points) : label;

  return (
    <li className="pack-question" data-status={isUpcoming ? 'locked' : status}>
      <div className="pack-question-head">
        <span className="pack-question-number">
          <span className="tile-status-icon" aria-hidden="true">
            <QuestionIcon status={status} isUpcoming={isUpcoming} />
          </span>
          {messages.quizGrid.questionTile(question.number)}
          <span className="visually-hidden">: {label}</span>
        </span>
        <span className="pack-question-points">{points}</span>
      </div>
      {isUpcoming ? null : (
        <QuestionBody question={question} answer={answer} status={status} isEnded={isEnded} />
      )}
    </li>
  );
}

function QuestionIcon({ status, isUpcoming }: Readonly<{
  status: keyof typeof statusIcons;
  isUpcoming: boolean;
}>): JSX.Element | null {
  if (isUpcoming) return <Lock size={iconSize} />;
  const StatusIcon = statusIcons[status];
  return StatusIcon ? <StatusIcon size={iconSize} /> : null;
}

function QuestionBody({ question, answer, status, isEnded }: Readonly<{
  question: Question;
  answer: string | undefined;
  status: keyof typeof statusIcons;
  isEnded: boolean;
}>): JSX.Element {
  const showsCorrectAnswer = status === 'incorrect' || (status === 'pending' && isEnded);
  const canAnswer = !isEnded && status === 'pending';

  return (
    <>
      <div className="pack-question-prompt"><QuestionMarkdown>{question.prompt}</QuestionMarkdown></div>
      <dl className="pack-question-answers">
        {answer === undefined ? null : (
          <div><dt>{messages.question.yourChoice}:</dt><dd>{answer}</dd></div>
        )}
        {showsCorrectAnswer ? (
          <div><dt>{messages.question.correctAnswer}:</dt><dd>{question.correct}</dd></div>
        ) : null}
      </dl>
      {canAnswer ? (
        <TransitionLink to={`/ngoi-sao-giao-ly/${question.number}`}>
          {messages.packDetail.answerQuestion(question.number)}
        </TransitionLink>
      ) : null}
    </>
  );
}
