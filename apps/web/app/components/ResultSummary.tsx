import type { JSX } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { maximumScore, questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

export function ResultSummary({ score, isPublished, leaderboardPath, onToggleVisibility }: Readonly<{
  score: number;
  isPublished: boolean;
  leaderboardPath: string;
  onToggleVisibility: () => void;
}>): JSX.Element {
  return (
    <>
      <section className="result-hero">
        <span className="result-star" aria-hidden="true">★</span>
        <h1>{messages.result.completedTitle}</h1>
        <p className="result-score"><strong>{score}</strong> / {messages.common.points(maximumScore)}</p>
        <p>{messages.result.answeredAll(questions.length)}</p>
      </section>
      <section className="result-privacy flow" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">{messages.result.privacyTitle}</h2>
        <div className="result-visibility-setting">
          <button
            className="result-visibility"
            type="button"
            role="switch"
            aria-checked={isPublished}
            aria-describedby="result-visibility-description"
            onClick={onToggleVisibility}
          >
            <span>{messages.result.publishResult}</span>
            <span className="result-visibility-track" aria-hidden="true" />
          </button>
          <p id="result-visibility-description">
            {isPublished ? messages.result.publishedDescription : messages.result.privateDescription}
          </p>
        </div>
      </section>
      <nav className="actions result-actions" aria-label={messages.result.afterResultNavigation}>
        <TransitionLink className="button button-primary" to="/cau-hoi">{messages.result.reviewQuestions}</TransitionLink>
        <TransitionLink to={leaderboardPath}>{messages.result.leaderboard}</TransitionLink>
      </nav>
    </>
  );
}
