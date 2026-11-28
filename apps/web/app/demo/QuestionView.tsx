import type { JSX } from 'react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';

import { useDemo } from './DemoLayout';
import { answerStatus, maximumScore, questions, statusLabels } from './questions';

type Question = (typeof questions)[number];
const optionLabels = ['A', 'B', 'C', 'D'];

function QuestionChoices({ question, isUncertain }: Readonly<{ question: Question; isUncertain: boolean }>) {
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
        <legend className="visually-hidden">Đáp án cho câu {question.number}</legend>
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
            {isAnswered && option === question.correct && <strong className="choice-note">Đáp án đúng</strong>}
            {status === 'incorrect' && option === answer && <strong className="choice-note">Em đã chọn</strong>}
          </label>
        ))}
      </fieldset>
      {isAnswered && (
        <div className="feedback" data-status={status} role="status">
          <strong>{statusLabels[status]} · +{status === 'correct' ? question.points : 0} điểm</strong>
          <p>Đáp án đã được ghi nhận.</p>
        </div>
      )}
      {showsUncertain && (
        <div className="feedback" role="alert">
          <strong>Chưa xác nhận được câu trả lời</strong>
          <p>Hãy kiểm tra kết nối rồi mở lại câu hỏi để xem trạng thái đã lưu.</p>
        </div>
      )}
      <div className="actions">
        {showsUncertain && (
          <Link className="button button-primary" to={`/cau-hoi/${question.number}`}>Mở lại câu hỏi</Link>
        )}
        {isAnswered && (
          <Link className="button button-primary" to={isComplete ? '/ket-qua' : nextPath}>
            {isComplete ? 'Xem kết quả' : 'Tiếp tục'}
          </Link>
        )}
        {!isAnswered && !showsUncertain && (
          <>
            <button className="button button-primary" type="submit" disabled={!selection}>Trả lời</button>
            <Link className="button button-secondary" to={nextPath}>Bỏ qua</Link>
          </>
        )}
      </div>
    </form>
  );
}

export default function QuestionView(): JSX.Element {
  const { number, preview } = useParams();
  const { score } = useDemo();
  const question = questions.find((item) => String(item.number) === number);

  if (!question) {
    return (
      <main className="page page-narrow">
        <h1>Không tìm thấy câu hỏi</h1>
        <Link to="/cau-hoi">Về danh sách câu hỏi</Link>
      </main>
    );
  }

  return (
    <main className="page page-narrow">
      <div className="page-toolbar">
        <Link to="/cau-hoi">Danh sách câu hỏi</Link>
        <span><strong>{score}</strong> / {maximumScore} điểm</span>
      </div>
      <div className="question-heading">
        <p className="eyebrow">Câu {question.number} / {questions.length} · {question.points} điểm</p>
        <h1>{question.prompt}</h1>
      </div>
      <QuestionChoices key={`${question.number}/${preview ?? ''}`} question={question} isUncertain={preview === 'mat-ket-noi'} />
    </main>
  );
}
