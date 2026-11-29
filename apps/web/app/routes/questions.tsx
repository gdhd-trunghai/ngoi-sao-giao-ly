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
  const { answers } = useDemo();
  const now = useDemoClock(clockIntervalMs);
  const packs = visiblePacks(questionPacks, now);
  const openPacks = packs.filter((pack) => now >= pack.startsAt);
  const openNumbers = new Set(openPacks.flatMap((pack) => pack.questionNumbers));
  const nextQuestion = questions.find(({ number }) => openNumbers.has(number) && answers[number] === undefined);
  const heroPath = nextQuestion ? `/ngoi-sao-giao-ly/${nextQuestion.number}` : openPacks[0] && `/ket-qua/${openPacks[0].id}`;

  return (
    <main>
      <div className="page">
        <section className="quiz-hero" aria-labelledby="quiz-heading">
          <div>
            <p className="eyebrow">{messages.familyName}</p>
            <h1 id="quiz-heading">{messages.quizGrid.heroTitle}</h1>
            <p>{messages.quizGrid.heroDescription}</p>
            {heroPath ? (
              <TransitionLink className="button button-primary" to={heroPath}>
                {nextQuestion ? messages.quizGrid.continue : messages.quizGrid.viewResult}
              </TransitionLink>
            ) : null}
          </div>
          <div className="star-art" aria-hidden="true"><span>★</span></div>
        </section>
        {packs.length === 0 ? (
          <p className="pack-empty">{messages.quizGrid.emptyTitle}</p>
        ) : (
          packs.map((pack) => <QuestionPackSection key={pack.id} pack={pack} answers={answers} now={now} />)
        )}
      </div>
    </main>
  );
}
