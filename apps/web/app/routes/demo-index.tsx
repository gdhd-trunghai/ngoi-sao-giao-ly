import type { JSX } from 'react';
import { Link } from 'react-router';

import { useDemo } from '~/demo/DemoContext';
import { demoScenes } from '~/demo/scenes';
import { messages } from '~/i18n/messages';

function renderScene(scene: (typeof demoScenes)[number]) {
  return (
    <section className="demo-group flow" key={scene.label}>
      <h2>{scene.label}</h2>
      <ul>
        {scene.pages.map((page) => <li key={page.path}><Link to={page.path}>{page.label}</Link></li>)}
      </ul>
    </section>
  );
}

export default function DemoIndex(): JSX.Element {
  const { reset } = useDemo();

  return (
    <main className="page page-narrow">
      <div className="section-heading flow">
        <h1>{messages.demoIndex.title}</h1>
        <p>{messages.demoIndex.description}</p>
        <Link className="button button-primary" to="/cau-hoi" onClick={reset}>{messages.demoIndex.openSampleAttempt}</Link>
      </div>
      {demoScenes.map(renderScene)}
    </main>
  );
}
