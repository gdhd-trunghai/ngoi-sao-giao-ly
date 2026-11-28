import type { JSX } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import { messages } from '../i18n/messages';
import { useDemo } from './DemoLayout';
import { maximumScore, questions } from './questions';
import { publishedExample } from './scenes';

export function ResultContent(): JSX.Element {
  const { preview } = useParams();
  const navigate = useNavigate();
  const { answeredCount, score, isPublished, setPublished } = useDemo();
  const isPreview = preview === 'mau' || preview === 'cong-khai';
  const showsPublished = isPreview ? preview === 'cong-khai' : isPublished;

  if (!isPreview && answeredCount !== questions.length) {
    return (
      <section className="profile-settings flow" aria-labelledby="profile-heading">
        <h1>{messages.result.incompleteTitle}</h1>
        <p>{messages.result.incompleteDescription(answeredCount, questions.length)}</p>
        <Link className="button button-primary" to="/cau-hoi">{messages.common.backToQuestionList}</Link>
      </section>
    );
  }

  const previewMode = showsPublished ? 'cong-khai' : 'trong';
  const leaderboardPath = isPreview ? `/xep-hang/${previewMode}` : '/xep-hang';

  function toggleResultVisibility() {
    if (isPreview) {
      void navigate(showsPublished ? '/ket-qua/mau' : '/ket-qua/cong-khai');
      return;
    }

    setPublished(!showsPublished);
  }

  return (
    <>
      <section className="result-hero">
        <span className="result-star" aria-hidden="true">★</span>
        <h1>{messages.result.completedTitle}</h1>
        <p className="result-score"><strong>{isPreview ? publishedExample.score : score}</strong> / {messages.common.points(maximumScore)}</p>
        <p>{messages.result.answeredAll(questions.length)}</p>
      </section>
      <section className="result-privacy flow" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">{messages.result.privacyTitle}</h2>
        <div className="result-visibility-setting">
          <button
            className="result-visibility"
            type="button"
            role="switch"
            aria-checked={showsPublished}
            aria-describedby="result-visibility-description"
            onClick={toggleResultVisibility}
          >
            <span>{messages.result.publishResult}</span>
            <span className="result-visibility-track" aria-hidden="true" />
          </button>
          <p id="result-visibility-description">
            {showsPublished
              ? messages.result.publishedDescription
              : messages.result.privateDescription}
          </p>
        </div>
      </section>
      <nav className="actions result-actions" aria-label={messages.result.afterResultNavigation}>
        <Link className="button button-primary" to="/cau-hoi">{messages.result.reviewQuestions}</Link>
        <Link to={leaderboardPath}>{messages.result.leaderboard}</Link>
      </nav>
    </>
  );
}

export default function Result(): JSX.Element {
  return (
    <main className="page page-narrow">
      <ResultContent />
    </main>
  );
}
