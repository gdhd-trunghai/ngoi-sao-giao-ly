import './questions.css';

import type { JSX } from 'react';

import { QuestionPackSection } from '~/components/QuestionPackSection';
import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { questionPacks, visiblePacks } from '~/demo/packs';
import { questions } from '~/demo/questions';
import { useDemoClock } from '~/hooks/useDemoClock';
import { messages } from '~/i18n/messages';

const clockIntervalMs = 1000;

export default function QuestionGrid(): JSX.Element {
  const { answers, openQuestion } = useDemo();
  const now = useDemoClock(clockIntervalMs);
  const packs = visiblePacks(questionPacks, now);
  const openPacks = packs.filter((pack) => now >= pack.startsAt);
  const openNumbers = new Set(openPacks.flatMap((pack) => pack.questionNumbers));
  const nextQuestion = questions.find(({ number }) => openNumbers.has(number) && answers[number] === undefined);
  const hasStarted = [...openNumbers].some((number) => answers[number] !== undefined);
  const heroResultPath = openPacks[0] && `/ket-qua/${openPacks[0].id}`;

  return (
    <main>
      <div className="page">
        <section className="quiz-hero" aria-labelledby="quiz-heading">
          <div>
            <hgroup>
              <p>{messages.quizGrid.heroIntro}</p>
              <h1 id="quiz-heading">{messages.quizGrid.heroTitle}</h1>
              <p>{messages.quizGrid.heroAttribution}</p>
            </hgroup>
            {nextQuestion ? (
              <button className="button button-primary" type="button" onClick={() => openQuestion(nextQuestion.number)}>
                {hasStarted ? messages.quizGrid.continue : messages.quizGrid.start}
              </button>
            ) : heroResultPath && (
              <TransitionLink className="button button-primary" to={heroResultPath}>{messages.quizGrid.viewResult}</TransitionLink>
            )}
          </div>
          <div className="star-art" aria-hidden="true"><span>★</span></div>
        </section>
        {packs.length === 0 ? (
          <p className="pack-empty">{messages.quizGrid.emptyTitle}</p>
        ) : (
          packs.map((pack) => (
            <QuestionPackSection
              key={pack.id}
              pack={pack}
              answers={answers}
              now={now}
              onOpenQuestion={openQuestion}
            />
          ))
        )}
      </div>
    </main>
  );
}
