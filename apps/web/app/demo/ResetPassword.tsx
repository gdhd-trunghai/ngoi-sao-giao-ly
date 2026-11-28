import type { FormEvent, JSX } from 'react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';

const passwordMinLength = 8;

const resetPasswordFeedback = {
  'mat-khau-ngan': `Mật khẩu cần có ít nhất ${passwordMinLength} ký tự.`,
  'mat-khau-khong-khop': 'Hai mật khẩu chưa giống nhau. Hãy nhập lại.',
} as const;

type ResetPasswordPreview = keyof typeof resetPasswordFeedback;

function isResetPasswordPreview(preview: string | undefined): preview is ResetPasswordPreview {
  return preview !== undefined && Object.hasOwn(resetPasswordFeedback, preview);
}

export default function ResetPassword(): JSX.Element {
  const { preview } = useParams();
  const [isDone, setIsDone] = useState(preview === 'thanh-cong');
  const [submitError, setSubmitError] = useState<string>();
  const isExpired = preview === 'het-han';
  const error = submitError ?? (isResetPasswordPreview(preview) ? resetPasswordFeedback[preview] : undefined);

  function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('password') !== form.get('confirm')) {
      setSubmitError(resetPasswordFeedback['mat-khau-khong-khop']);
      return;
    }
    setSubmitError(undefined);
    setIsDone(true);
  }

  function renderBody(): JSX.Element {
    if (isDone) {
      return (
        <>
          <p className="feedback" role="status">Mật khẩu đã được đặt lại. Em có thể đăng nhập bằng mật khẩu mới.</p>
          <Link className="button button-primary" to="/">Đăng nhập</Link>
        </>
      );
    }
    if (isExpired) {
      return (
        <>
          <p className="feedback" role="alert">
            Liên kết này đã hết hạn hoặc đã được dùng. Hãy yêu cầu một liên kết mới.
          </p>
          <Link className="button button-primary" to="/tai-khoan/quen-mat-khau">Gửi lại liên kết</Link>
        </>
      );
    }
    return (
      <>
        <p>Chọn mật khẩu mới có ít nhất {passwordMinLength} ký tự.</p>
        {error && <p className="feedback" role="alert">{error}</p>}
        <form className="flow" onSubmit={resetPassword}>
          <label className="field">
            Mật khẩu mới
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={passwordMinLength}
              required
            />
          </label>
          <label className="field">
            Nhập lại mật khẩu mới
            <input
              name="confirm"
              type="password"
              autoComplete="new-password"
              minLength={passwordMinLength}
              required
            />
          </label>
          <button className="button button-primary" type="submit">Đặt lại mật khẩu</button>
        </form>
      </>
    );
  }

  return (
    <main className="page page-account">
      <section className="account-intro">
        <div className="star-art" aria-hidden="true"><span>★</span></div>
        <h1>Ngôi Sao Giáo Lý</h1>
        <p>Chỉ còn một bước nữa để em quay lại ôn bài.</p>
      </section>
      <section className="account-panel" aria-labelledby="account-heading">
        <h2 id="account-heading">Đặt lại mật khẩu</h2>
        {renderBody()}
      </section>
    </main>
  );
}
