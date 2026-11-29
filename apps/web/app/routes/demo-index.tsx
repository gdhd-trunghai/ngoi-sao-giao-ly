import type { JSX } from 'react';

import { TransitionLink } from '~/components/TransitionLink';
import { useDemo } from '~/demo/DemoContext';
import { demoScenes } from '~/demo/scenes';
import { messages } from '~/i18n/messages';

function renderScene(scene: (typeof demoScenes)[number]) {
  return (
    <section className="demo-group flow" key={scene.label}>
      <h2>{scene.label}</h2>
      <ul>
        {scene.pages.map((page) => (
          <li key={page.path}><TransitionLink to={page.path}>{page.label}</TransitionLink></li>
        ))}
      </ul>
    </section>
  );
}

export default function DemoIndex(): JSX.Element {
  const { reset } = useDemo();

  return (
    <main>
      <div className="page page-narrow">
        <div className="section-heading flow">
          <h1>{messages.demoIndex.title}</h1>
          <p>{messages.demoIndex.restoreDescription}</p>
          <TransitionLink className="button button-primary" to="/ngoi-sao-giao-ly" onClick={reset}>{messages.demoIndex.restoreAttempt}</TransitionLink>
        </div>
        {demoScenes.map(renderScene)}
      </div>
    </main>
  );
}
