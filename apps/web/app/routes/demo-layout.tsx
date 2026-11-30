import './demo-layout.css';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';

import { QuestionModal } from '~/components/QuestionModal';
import { type DemoContext, profileNameMaxLength } from '~/demo/DemoContext';
import { answerStatus, questions, sampleAnswers } from '~/demo/questions';
import { publishedExample } from '~/demo/scenes';

type DemoAttempt = Pick<DemoContext, 'answers' | 'isPublished' | 'fullName'>;

const initialAttempt: DemoAttempt = { answers: sampleAnswers, isPublished: false, fullName: publishedExample.name };
const attemptStorageKey = 'ngoi-sao-giao-ly.demo-attempt';

function normalizeFullName(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const name = value.trim();
  return name.length > 0 && name.length <= profileNameMaxLength ? name : undefined;
}

function readAttempt(): DemoAttempt {
  try {
    const saved = sessionStorage.getItem(attemptStorageKey);
    if (saved === null) return initialAttempt;

    const attempt: unknown = JSON.parse(saved);
    if (typeof attempt !== 'object' || attempt === null || !('answers' in attempt)) return initialAttempt;
    if (typeof attempt.answers !== 'object' || attempt.answers === null) return initialAttempt;

    const storedAnswers = new Map<string, unknown>(Object.entries(attempt.answers));
    const answers: Record<number, string> = { ...sampleAnswers };
    for (const { number, options } of questions) {
      const answer = storedAnswers.get(String(number));
      if (typeof answer === 'string' && options.includes(answer)) answers[number] = answer;
    }

    return {
      answers,
      isPublished: 'isPublished' in attempt && attempt.isPublished === true,
      fullName: normalizeFullName('fullName' in attempt ? attempt.fullName : undefined) ?? initialAttempt.fullName,
    };
  } catch {
    return initialAttempt;
  }
}

export default function DemoLayout(): JSX.Element {
  const [attempt, setAttempt] = useState<DemoAttempt>();
  const { answers, isPublished, fullName } = attempt ?? initialAttempt;
  const [openQuestion, setOpenQuestion] = useState<number>();
  const { pathname } = useLocation();
  useEffect(() => {
    setOpenQuestion(undefined);
  }, [pathname]);

  useEffect(() => {
    setAttempt(readAttempt());
  }, []);

  useEffect(() => {
    if (attempt === undefined) return;

    try {
      sessionStorage.setItem(attemptStorageKey, JSON.stringify(attempt));
    } catch {
      // The demo can still be played with in-memory state when browser storage is unavailable.
    }
  }, [attempt]);

  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce((total, question) => {
    return answerStatus(answers[question.number], question) === 'correct' ? total + question.points : total;
  }, 0);

  const demo: DemoContext = {
    answers,
    score,
    answeredCount,
    openQuestion: setOpenQuestion,
    submitAnswer: (questionNumber, answer) => {
      setAttempt((previous = initialAttempt) => previous.answers[questionNumber] === undefined
        ? { ...previous, answers: { ...previous.answers, [questionNumber]: answer } }
        : previous);
    },
    isPublished,
    setPublished: (published) => {
      setAttempt((previous = initialAttempt) => ({ ...previous, isPublished: published }));
    },
    fullName,
    setFullName: (name) => {
      const cleanName = normalizeFullName(name);
      if (cleanName === undefined) return false;
      setAttempt((previous = initialAttempt) => ({ ...previous, fullName: cleanName }));
      return true;
    },
    reset: () => setAttempt((previous = initialAttempt) => ({ ...initialAttempt, fullName: previous.fullName })),
    signOut: () => setAttempt(initialAttempt),
  };

  return (
    <>
      <Outlet context={demo} />
      {openQuestion === undefined ? null : (
        <QuestionModal
          number={openQuestion}
          answers={answers}
          submitAnswer={demo.submitAnswer}
          onOpenQuestion={setOpenQuestion}
          onClose={() => setOpenQuestion(undefined)}
        />
      )}
    </>
  );
}
