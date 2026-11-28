import type { FormEvent, JSX } from 'react';
import { useRef, useState } from 'react';

import { profileNameMaxLength, useDemo } from './DemoLayout';

export default function ProfileSettings(): JSX.Element {
  const { fullName, setFullName } = useDemo();
  const nameInput = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useState(false);

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = nameInput.current?.value;
    if (name === undefined || !setFullName(name)) return;
    setSaved(true);
  }

  return (
    <section className="profile-settings flow" aria-labelledby="profile-heading">
      <h1 id="profile-heading">Cài đặt hồ sơ</h1>
      <form className="flow" onSubmit={saveProfile}>
        <label className="field">
          Họ và tên
          <input
            key={fullName}
            ref={nameInput}
            autoComplete="name"
            defaultValue={fullName}
            maxLength={profileNameMaxLength}
            pattern=".*\S.*"
            required
            onChange={() => setSaved(false)}
          />
        </label>
        <button className="button button-primary" type="submit">Lưu thay đổi</button>
        {saved && <p role="status">Đã lưu hồ sơ.</p>}
      </form>
    </section>
  );
}
