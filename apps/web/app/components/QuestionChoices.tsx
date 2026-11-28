import type { FormEvent, JSX } from 'react';
import { useState } from 'react';
import { Link } from 'react-router';

import { useDemo } from '~/demo/DemoContext';
import { answerStatus, questions, statusLabels } from '~/demo/questions';
import { messages } from '~/i18n/messages';

type Question = (typeof questions)[number];
const optionLabels = ['A', 'B', 'C', 'D'];

export function QuestionChoices({ question, isUncertain }: Readonly<{
  question: Question;
  isUncertain: boolean;
}>): JSX.Element {
  const { answers, answeredCount, submitAnswer } = useDemo();
  const [selection, setSelection] = useState('');
  const answer = answers[question.number];
  const status = answerStatus(answer, question);
  const isAnswered = status !== 'pending';
  const showsUncertain = isUncertain && !isAnswered;
  const isComplete = answeredCount === questions.length;
  const nextQuestion = questions.find((next) => next.number > question.number && answers[next.number] === undefined);
  const nextPath = nextQuestion ? `/cau-hoi/${nextQuestion.number}` : '/cau-hoi';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selection || isAnswered || isUncertain) return;
    submitAnswer(question.number, selection);
  }

  return (
    <form className="flow" onSubmit={handleSubmit}>
      <fieldset className="choices" disabled={isAnswered || isUncertain}>
        <legend className="visually-hidden">{messages.question.answersLegend(question.number)}</legend>
        {question.options.map((option, index) => (
          <label
            className="choice"
            key={option}
            data-correct={isAnswered && option === question.correct}
            data-incorrect={status === 'incorrect' && option === answer}
          >
            <input
              type="radio"
              name="answer"
              value={option}
              checked={(answer ?? selection) === option}
              onChange={() => setSelection(option)}
            />
            <span className="choice-letter" aria-hidden="true">{optionLabels[index]}</span>
            <span>{option}</span>
            {isAnswered && option === question.correct && <strong className="choice-note">{messages.question.correctAnswer}</strong>}
            {status === 'incorrect' && option === answer && <strong className="choice-note">{messages.question.yourChoice}</strong>}
          </label>
        ))}
      </fieldset>
      {isAnswered && (
        <div className="feedback" data-status={status} role="status">
          <strong>{messages.question.feedbackTitle(statusLabels[status], status === 'correct' ? question.points : 0)}</strong>
          <p>{messages.question.answerRecorded}</p>
        </div>
      )}
      {showsUncertain && (
        <div className="feedback" role="alert">
          <strong>{messages.question.uncertainTitle}</strong>
          <p>{messages.question.uncertainDescription}</p>
        </div>
      )}
      <div className="actions">
        {showsUncertain && (
          <Link className="button button-primary" to={`/cau-hoi/${question.number}`}>{messages.question.reopen}</Link>
        )}
        {isAnswered && (
          <Link className="button button-primary" to={isComplete ? '/ket-qua' : nextPath}>
            {isComplete ? messages.question.viewResult : messages.question.next}
          </Link>
        )}
        {!isAnswered && !showsUncertain && (
          <>
            <button className="button button-primary" type="submit" disabled={!selection}>{messages.question.answer}</button>
            <Link className="button button-secondary" to={nextPath}>{messages.question.skip}</Link>
          </>
        )}
      </div>
    </form>
  );
}
