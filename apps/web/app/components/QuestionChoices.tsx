import './QuestionChoices.css';

import type { FormEvent, JSX } from 'react';
import { useState } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import type { DemoContext } from '~/demo/DemoContext';
import { packOfQuestion, questionPacks } from '~/demo/packs';
import { answerStatus, questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

type Question = (typeof questions)[number];
const optionLabels = ['A', 'B', 'C', 'D'];

export function QuestionChoices({ question, answers, submitAnswer, onOpenQuestion }: Readonly<{
  question: Question;
  answers: DemoContext['answers'];
  submitAnswer: DemoContext['submitAnswer'];
  onOpenQuestion: (number: number) => void;
}>): JSX.Element {
  const [selection, setSelection] = useState('');
  const answer = answers[question.number];
  const status = answerStatus(answer, question);
  const isAnswered = status !== 'pending';
  const pack = packOfQuestion(questionPacks, question.number);
  const nextQuestion = questions.find((next) => (
    next.number > question.number
    && pack?.questionNumbers.includes(next.number)
    && answers[next.number] === undefined
  ));
  const nextProps = { nextQuestion, resultPath: `/ket-qua/${pack?.id ?? ''}`, onOpenQuestion };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selection || isAnswered) return;
    submitAnswer(question.number, selection);
  }

  return (
    <form className="flow" onSubmit={handleSubmit}>
      <fieldset className="choices" disabled={isAnswered}>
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
      <div className="actions">
        {isAnswered ? <NextAction {...nextProps} /> : (
          <>
            <NextAction {...nextProps} isSkip />
            <button className="button button-primary" type="submit" disabled={!selection}>{messages.question.answer}</button>
          </>
        )}
      </div>
    </form>
  );
}

function NextAction({ nextQuestion, resultPath, onOpenQuestion, isSkip = false }: Readonly<{
  nextQuestion: Question | undefined;
  resultPath: string;
  onOpenQuestion: (number: number) => void;
  isSkip?: boolean;
}>): JSX.Element {
  const className = isSkip ? 'button button-secondary' : 'button button-primary';
  if (nextQuestion) {
    return (
      <button className={className} type="button" onClick={() => onOpenQuestion(nextQuestion.number)}>
        {isSkip ? messages.question.skip : messages.question.next}
      </button>
    );
  }

  return (
    <TransitionLink className={className} to={resultPath}>
      {isSkip ? messages.question.skipToResult : messages.question.viewResult}
    </TransitionLink>
  );
}
