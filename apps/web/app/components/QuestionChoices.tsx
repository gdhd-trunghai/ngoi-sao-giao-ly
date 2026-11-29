import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { packOfQuestion, questionPacks } from '~/demo/packs';
import { answerStatus, questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

type Question = (typeof questions)[number];
const optionLabels = ['A', 'B', 'C', 'D'];

export function QuestionChoices({ question, isUncertain }: Readonly<{
  question: Question;
  isUncertain: boolean;
}>): JSX.Element {
  const { answers, submitAnswer } = useDemo();
  const [selection, setSelection] = useState('');
  const answer = answers[question.number];
  const status = answerStatus(answer, question);
  const isAnswered = status !== 'pending';
  const showsUncertain = isUncertain && !isAnswered;
  const pack = packOfQuestion(questionPacks, question.number);
  const nextQuestion = questions.find((next) => (
    next.number > question.number
    && pack?.questionNumbers.includes(next.number)
    && answers[next.number] === undefined
  ));
  const nextPath = nextQuestion ? `/ngoi-sao-giao-ly/${nextQuestion.number}` : `/ket-qua/${pack?.id ?? ''}`;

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
      {showsUncertain && (
        <div className="feedback" role="alert">
          <strong>{messages.question.uncertainTitle}</strong>
          <p>{messages.question.uncertainDescription}</p>
        </div>
      )}
      <div className="actions">
        {showsUncertain && (
          <TransitionLink className="button button-primary" to={`/ngoi-sao-giao-ly/${question.number}`}>{messages.question.reopen}</TransitionLink>
        )}
        {isAnswered && (
          <TransitionLink className="button button-primary" to={nextPath}>
            {nextQuestion ? messages.question.next : messages.question.viewResult}
          </TransitionLink>
        )}
        {!isAnswered && !showsUncertain && (
          <>
            <TransitionLink className="button button-secondary" to={nextPath}>{messages.question.skip}</TransitionLink>
            <button className="button button-primary" type="submit" disabled={!selection}>{messages.question.answer}</button>
          </>
        )}
      </div>
    </form>
  );
}
