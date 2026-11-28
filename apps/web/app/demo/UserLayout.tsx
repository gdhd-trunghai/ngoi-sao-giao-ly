import { ClipboardCheck, LogOut, UserCog } from 'lucide-react';
import { type JSX, useRef } from 'react';
import { Link, NavLink, Outlet, useMatch, useNavigate } from 'react-router';

import { useDemo } from './DemoLayout';

export default function UserLayout(): JSX.Element {
  const demo = useDemo();
  const navigate = useNavigate();
  const showsResults = useMatch('/nguoi-dung') !== null;
  const confirmRef = useRef<HTMLDialogElement>(null);

  function signOut() {
    confirmRef.current?.close();
    demo.signOut();
    void navigate('/');
  }

  return (
    <main className="page user-page">
      <nav className="user-sidebar" aria-label="Tài khoản">
        <Link className="user-sidebar-item" to="/nguoi-dung" aria-current={showsResults ? 'page' : undefined}>
          <ClipboardCheck aria-hidden="true" />
          Xem kết quả
        </Link>
        <NavLink className="user-sidebar-item" to="/nguoi-dung/ho-so">
          <UserCog aria-hidden="true" />
          Cài đặt hồ sơ
        </NavLink>
        <button className="user-sidebar-item" type="button" onClick={() => confirmRef.current?.showModal()}>
          <LogOut aria-hidden="true" />
          Đăng xuất
        </button>
      </nav>
      <div className="user-content">
        <Outlet context={demo} />
      </div>
      <dialog className="confirm-dialog" ref={confirmRef} aria-labelledby="signout-title">
        <h2 id="signout-title">Đăng xuất?</h2>
        <p>Bạn có chắc muốn đăng xuất khỏi tài khoản không?</p>
        <div className="actions">
          <button className="button button-secondary" type="button" onClick={() => confirmRef.current?.close()}>Hủy</button>
          <button className="button button-primary" type="button" onClick={signOut}>Đăng xuất</button>
        </div>
      </dialog>
    </main>
  );
}
