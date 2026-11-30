import './QuestionModal.css';

import { X } from 'lucide-react';
import type { JSX } from 'react';
import { useEffect, useRef } from 'react';

import type { DemoContext } from '~/demo/DemoContext';
import { questions } from '~/demo/questions';
import { messages } from '~/i18n/messages';

import { QuestionChoices } from './QuestionChoices';
import { QuestionMarkdown } from './QuestionMarkdown';

export function QuestionModal({ number, answers, submitAnswer, onOpenQuestion, onClose }: Readonly<{
  number: number;
  answers: DemoContext['answers'];
  submitAnswer: DemoContext['submitAnswer'];
  onOpenQuestion: (number: number) => void;
  onClose: () => void;
}>): JSX.Element | null {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const question = questions.find((item) => item.number === number);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  function requestClose() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute('data-closing')) return;

    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations();
    void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => dialog.close());
  }

  if (!question) return null;

  const position = messages.question.position(question.number, questions.length);

  return (
    <dialog
      className="question-modal"
      ref={dialogRef}
      aria-label={position}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClose={onClose}
    >
      <div className="question-modal-body">
        <div className="question-toolbar">
          <p className="question-position">{position}</p>
          <button
            className="question-modal-close"
            type="button"
            aria-label={messages.question.close}
            onClick={requestClose}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="question-prompt">
          <QuestionMarkdown>{question.prompt}</QuestionMarkdown>
        </div>
        <QuestionChoices
          key={question.number}
          question={question}
          answers={answers}
          submitAnswer={submitAnswer}
          onOpenQuestion={onOpenQuestion}
        />
      </div>
    </dialog>
  );
}
