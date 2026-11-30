import './QuestionMarkdown.css';

import type { JSX } from 'react';
import Markdown from 'react-markdown';

export function QuestionMarkdown({ children }: Readonly<{ children: string }>): JSX.Element {
  return (
    <div className="question-markdown">
      <Markdown disallowedElements={['img']} unwrapDisallowed>{children}</Markdown>
    </div>
  );
}
