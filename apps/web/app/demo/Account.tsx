import type { JSX } from 'react';
import type { FormEvent } from 'react';
import { useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import { profileNameMaxLength, useDemo } from './DemoLayout';

const accountFeedback = {
  'thieu-thong-tin': 'Hãy điền đầy đủ thông tin để đăng ký.',
  'email-khong-hop-le': 'Hãy nhập email hợp lệ, ví dụ ten@example.com.',
  'email-da-dung': 'Email này đã được đăng ký. Hãy đăng nhập hoặc dùng email khác.',
  'sai-thong-tin': 'Email hoặc mật khẩu chưa đúng. Hãy kiểm tra và thử lại.',
} as const;

type AccountPreview = keyof typeof accountFeedback;

function isAccountPreview(preview: string | undefined): preview is AccountPreview {
  return preview !== undefined && Object.hasOwn(accountFeedback, preview);
}

export default function Account(): JSX.Element {
  const { mode, preview } = useParams();
  const navigate = useNavigate();
  const { setFullName } = useDemo();
  const nameInput = useRef<HTMLInputElement>(null);
  const isRegistration = mode === 'dang-ky';
  const title = isRegistration ? 'Tạo tài khoản' : 'Đăng nhập';
  const error = isAccountPreview(preview) ? accountFeedback[preview] : undefined;

  function enterDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isRegistration) {
      const fullName = nameInput.current?.value;
      if (fullName === undefined || !setFullName(fullName)) return;
    }
    void navigate('/cau-hoi');
  }

  return (
    <main className="page page-account">
      <section className="account-intro">
        <div className="star-art" aria-hidden="true"><span>★</span></div>
        <h1>Ngôi Sao Giáo Lý</h1>
        <p>Cùng ôn lại những điều em đã học trong lớp Giáo lý Gia Đình Hưng Đạo – Trung Hải.</p>
      </section>
      <section className="account-panel" aria-labelledby="account-heading">
        <h2 id="account-heading">{title}</h2>
        <p>
          Dùng email và mật khẩu mẫu. {isRegistration ? 'Họ tên và bài làm' : 'Bài làm'} được lưu trong tab này.
        </p>
        {error && <p className="feedback" role="alert">{error}</p>}
        <form className="flow" onSubmit={enterDemo}>
          {isRegistration && (
            <label className="field">
              Họ và tên
              <input
                ref={nameInput}
                autoComplete="name"
                placeholder="Ví dụ Nguyễn An"
                maxLength={profileNameMaxLength}
                pattern=".*\S.*"
                required
              />
            </label>
          )}
          <label className="field">
            Email
            <input type="email" autoComplete="off" placeholder="ten@example.com" required />
          </label>
          <label className="field">
            Mật khẩu
            <input
              type="password"
              autoComplete={isRegistration ? 'new-password' : 'off'}
              placeholder="Nhập mật khẩu mẫu"
              required
            />
          </label>
          <button className="button button-primary" type="submit">{title}</button>
        </form>
        {!isRegistration && (
          <p className="account-switch"><Link to="/tai-khoan/quen-mat-khau">Quên mật khẩu?</Link></p>
        )}
        <p className="account-switch">
          {isRegistration ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}{' '}
          <Link to={isRegistration ? '/' : '/tai-khoan/dang-ky'}>
            {isRegistration ? 'Đăng nhập' : 'Đăng ký'}
          </Link>
        </p>
      </section>
    </main>
  );
}
