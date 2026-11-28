import type { FormEvent, JSX } from 'react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';

const forgotPasswordFeedback = {
  'email-khong-hop-le': 'Hãy nhập email hợp lệ, ví dụ ten@example.com.',
  'email-khong-ton-tai': 'Chưa có tài khoản nào dùng email này. Hãy kiểm tra lại hoặc đăng ký mới.',
} as const;

type ForgotPasswordPreview = keyof typeof forgotPasswordFeedback;

function isForgotPasswordPreview(preview: string | undefined): preview is ForgotPasswordPreview {
  return preview !== undefined && Object.hasOwn(forgotPasswordFeedback, preview);
}

export default function ForgotPassword(): JSX.Element {
  const { preview } = useParams();
  const [isSent, setIsSent] = useState(preview === 'da-gui');
  const error = isForgotPasswordPreview(preview) ? forgotPasswordFeedback[preview] : undefined;

  function sendResetLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSent(true);
  }

  return (
    <main className="page page-account">
      <section className="account-intro">
        <div className="star-art" aria-hidden="true"><span>★</span></div>
        <h1>Ngôi Sao Giáo Lý</h1>
        <p>Quên mật khẩu cũng không sao. Em nhập email để nhận liên kết đặt lại mật khẩu.</p>
      </section>
      <section className="account-panel" aria-labelledby="account-heading">
        <h2 id="account-heading">Quên mật khẩu</h2>
        {isSent ? (
          <>
            <p className="feedback" role="status">
              Nếu email này đã đăng ký, em sẽ nhận được liên kết đặt lại mật khẩu trong ít phút.
              Hãy kiểm tra cả thư mục thư rác.
            </p>
            <Link className="button button-primary" to="/tai-khoan/dat-lai-mat-khau">
              Mở trang đặt lại mật khẩu mẫu
            </Link>
          </>
        ) : (
          <>
            <p>Đây là bản demo, chưa có email nào được gửi đi.</p>
            {error && <p className="feedback" role="alert">{error}</p>}
            <form className="flow" onSubmit={sendResetLink}>
              <label className="field">
                Email
                <input type="email" autoComplete="email" placeholder="ten@example.com" required />
              </label>
              <button className="button button-primary" type="submit">Gửi liên kết</button>
            </form>
          </>
        )}
        <p className="account-switch">
          Nhớ mật khẩu rồi? <Link to="/">Đăng nhập</Link>
        </p>
      </section>
    </main>
  );
}
