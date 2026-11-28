import type { JSX } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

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
        <h1>Bài làm chưa hoàn thành</h1>
        <p>Em đã trả lời {answeredCount} / {questions.length} câu.</p>
        <Link className="button button-primary" to="/cau-hoi">Về danh sách câu hỏi</Link>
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
        <h1>Em đã hoàn thành!</h1>
        <p className="result-score"><strong>{isPreview ? publishedExample.score : score}</strong> / {maximumScore} điểm</p>
        <p>Đã trả lời {questions.length} / {questions.length} câu</p>
      </section>
      <section className="result-privacy flow" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">Quyền riêng tư</h2>
        <div className="result-visibility-setting">
          <button
            className="result-visibility"
            type="button"
            role="switch"
            aria-checked={showsPublished}
            aria-describedby="result-visibility-description"
            onClick={toggleResultVisibility}
          >
            <span>Công khai kết quả</span>
            <span className="result-visibility-track" aria-hidden="true" />
          </button>
          <p id="result-visibility-description">
            {showsPublished
              ? 'Người đã đăng nhập có thể thấy tên hiển thị, điểm và hạng của em.'
              : 'Chỉ em xem được kết quả này.'}
          </p>
        </div>
      </section>
      <nav className="actions result-actions" aria-label="Sau khi xem kết quả">
        <Link className="button button-primary" to="/cau-hoi">Xem lại câu hỏi</Link>
        <Link to={leaderboardPath}>Bảng xếp hạng</Link>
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
