import type { JSX } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { answerStatus, maximumScore, questions, statusLabels } from '~/demo/questions';
import { messages } from '~/i18n/messages';

const statusIcons = { pending: '', correct: '✓', incorrect: '×' };

export default function QuestionGrid(): JSX.Element {
  const { answers, answeredCount, score } = useDemo();
  const nextQuestion = questions.find((question) => answers[question.number] === undefined);

  return (
    <main className="page">
      <section className="quiz-hero" aria-labelledby="quiz-heading">
        <div>
          <p className="eyebrow">{messages.familyName}</p>
          <h1 id="quiz-heading">{messages.quizGrid.heroTitle}</h1>
          <p>{messages.quizGrid.heroDescription}</p>
          <TransitionLink className="button button-primary" to={nextQuestion ? `/cau-hoi/${nextQuestion.number}` : '/ket-qua'}>
            {nextQuestion ? messages.quizGrid.continue : messages.quizGrid.viewResult}
          </TransitionLink>
        </div>
        <div className="star-art" aria-hidden="true"><span>★</span></div>
      </section>
      <section className="quiz-progress" aria-label={messages.quizGrid.progressLabel}>
        <div>
          <strong>{messages.quizGrid.progressTitle}</strong>
          <p>{messages.quizGrid.answeredCount(answeredCount, questions.length)}</p>
        </div>
        <progress aria-label={messages.quizGrid.answeredProgressLabel} value={answeredCount} max={questions.length} />
        <p className="score"><strong>{score}</strong> / {messages.common.points(maximumScore)}</p>
      </section>
      <section className="question-list" aria-labelledby="question-list-heading">
        <h2 id="question-list-heading">{messages.quizGrid.questionListTitle}</h2>
        <ol className="question-grid">
          {questions.map((question) => {
            const status = answerStatus(answers[question.number], question);
            return (
              <li key={question.number}>
                <TransitionLink className="question-tile" to={`/cau-hoi/${question.number}`} data-status={status}>
                  <span className="tile-status-icon" aria-hidden="true">{statusIcons[status]}</span>
                  <strong>{messages.quizGrid.questionTile(question.number)}</strong>
                  <span>{statusLabels[status]}</span>
                </TransitionLink>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
