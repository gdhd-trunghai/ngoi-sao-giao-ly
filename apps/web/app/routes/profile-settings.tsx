import type { FormEvent, JSX } from 'react';
import { useRef, useState } from 'react';

import { profileNameMaxLength, useDemo } from '~/demo/DemoContext';
import { messages } from '~/i18n/messages';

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
      <h1 id="profile-heading">{messages.profile.title}</h1>
      <form className="flow" onSubmit={saveProfile}>
        <label className="field">
          {messages.common.fullName}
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
        <button className="button button-primary" type="submit">{messages.profile.save}</button>
        {saved && <p role="status">{messages.profile.saved}</p>}
      </form>
    </section>
  );
}
