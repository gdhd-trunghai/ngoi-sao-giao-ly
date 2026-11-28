import type { JSX } from 'react';
import { Link, useParams } from 'react-router';

import { useDemo } from './DemoLayout';
import { publishedExample } from './scenes';

const exampleLeaders: readonly Readonly<{ name: string; score: number }>[] = [
  { name: 'Minh Anh', score: 7.5 },
  { name: 'Bảo Ngọc', score: 7.25 },
  { name: 'Gia Huy', score: 7.25 },
];

const scoreFormat = new Intl.NumberFormat('vi-VN');
const podiumSize = 3;

export default function Leaderboard(): JSX.Element {
  const { mode } = useParams();
  const isGuest = mode === 'khach';
  const { isPublished, score } = useDemo();
  const leaders = mode === 'trong' ? [] : [...exampleLeaders];
  if (mode === 'cong-khai') leaders.unshift(publishedExample);
  const playerEntry = { name: 'Em', score };
  const entries = isPublished
    ? [...leaders, playerEntry].sort((first, second) => second.score - first.score)
    : leaders;

  return (
    <main className="page page-narrow">
      <div className="section-heading">
        <h1>Bảng xếp hạng</h1>
        <p>Kết quả được người tham gia công khai sau khi hoàn thành.</p>
      </div>

      {!isGuest && entries.length > 0 && (
        <div className="flow leaderboard-layout">
          <section className="leaderboard-podium flow" aria-labelledby="podium-heading">
            <h2 id="podium-heading" className='podium-heading'>Top 3</h2>
            <ol className="podium-entries">
              {entries.slice(0, podiumSize).map((entry, index) => {
                const rank = index + 1;
                return (
                  <li className="podium-entry" key={entry.name} data-rank={rank}>
                    <span className="visually-hidden">Hạng {rank}: </span>
                    <strong>{entry.name}</strong>
                    <span className="podium-score">{scoreFormat.format(entry.score)} điểm</span>
                    <span className="podium-step" aria-hidden="true">{rank}</span>
                  </li>
                );
              })}
            </ol>
          </section>
          <section className="flow" aria-labelledby="standings-heading">
            <h2 id="standings-heading">Tất cả thứ hạng</h2>
            <div className="leaderboard-sheet">
              <table className="leaderboard">
                <caption className="visually-hidden">Kết quả công khai theo thứ hạng</caption>
                <thead>
                  <tr><th scope="col">Hạng</th><th scope="col">Tên hiển thị</th><th scope="col">Điểm</th></tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => (
                    <tr key={entry.name} data-current-player={entry === playerEntry}>
                      <td><span className="rank">{index + 1}</span></td>
                      <th scope="row">{entry.name}</th>
                      <td>{scoreFormat.format(entry.score)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
      {!isGuest && entries.length === 0 && (
        <section className="empty-state flow">
          <h2>Chưa có kết quả công khai</h2>
          <p>Kết quả sẽ xuất hiện ở đây khi có người chia sẻ điểm sau khi hoàn thành bài.</p>
          <Link to="/cau-hoi">Về danh sách câu hỏi</Link>
        </section>
      )}
    </main>
  );
}
