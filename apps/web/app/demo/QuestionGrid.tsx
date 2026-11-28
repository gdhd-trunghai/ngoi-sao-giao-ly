import type { JSX } from 'react';
import { Link } from 'react-router';

import { useDemo } from './DemoLayout';
import { answerStatus, maximumScore, questions, statusLabels } from './questions';

const statusIcons = { pending: '', correct: '✓', incorrect: '×' };

export default function QuestionGrid(): JSX.Element {
  const { answers, answeredCount, score } = useDemo();
  const nextQuestion = questions.find((question) => answers[question.number] === undefined);

  return (
    <main className="page">
      <section className="quiz-hero" aria-labelledby="quiz-heading">
        <div>
          <p className="eyebrow">Gia Đình Hưng Đạo – Trung Hải</p>
          <h1 id="quiz-heading">Ngôi Sao Giáo Lý</h1>
          <p>Chọn một câu để trả lời hoặc xem lại đáp án của em.</p>
          <Link className="button button-primary" to={nextQuestion ? `/cau-hoi/${nextQuestion.number}` : '/ket-qua'}>
            {nextQuestion ? 'Tiếp tục làm bài' : 'Xem kết quả'}
          </Link>
        </div>
        <div className="star-art" aria-hidden="true"><span>★</span></div>
      </section>
      <section className="quiz-progress" aria-label="Tiến độ làm bài">
        <div>
          <strong>Tiến độ</strong>
          <p>{answeredCount} / {questions.length} câu đã trả lời</p>
        </div>
        <progress aria-label="Số câu đã trả lời" value={answeredCount} max={questions.length} />
        <p className="score"><strong>{score}</strong> / {maximumScore} điểm</p>
      </section>
      <section className="question-list" aria-labelledby="question-list-heading">
        <h2 id="question-list-heading">Danh sách câu hỏi</h2>
        <ol className="question-grid">
          {questions.map((question) => {
            const status = answerStatus(answers[question.number], question);
            return (
              <li key={question.number}>
                <Link className="question-tile" to={`/cau-hoi/${question.number}`} data-status={status}>
                  <span className="tile-status-icon" aria-hidden="true">{statusIcons[status]}</span>
                  <strong>Câu {question.number}</strong>
                  <span>{statusLabels[status]}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
