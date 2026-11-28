import { ClipboardList, Trophy, UserRound } from 'lucide-react';
import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useOutletContext } from 'react-router';

import { messages } from './messages';
import { answerStatus, questions, sampleAnswers } from './questions';
import { publishedExample } from './scenes';

export const profileNameMaxLength = 80;

type DemoContext = Readonly<{
  answers: Readonly<Record<number, string>>;
  score: number;
  answeredCount: number;
  submitAnswer: (questionNumber: number, answer: string) => void;
  isPublished: boolean;
  setPublished: (isPublished: boolean) => void;
  fullName: string;
  setFullName: (fullName: string) => boolean;
  reset: () => void;
  signOut: () => void;
}>;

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

    const isComplete = Object.keys(answers).length === questions.length;
    return {
      answers,
      isPublished: isComplete && 'isPublished' in attempt && attempt.isPublished === true,
      fullName: normalizeFullName('fullName' in attempt ? attempt.fullName : undefined) ?? initialAttempt.fullName,
    };
  } catch {
    return initialAttempt;
  }
}

export function useDemo(): DemoContext {
  return useOutletContext<DemoContext>();
}

function SiteHeader({ fullName, isGuest }: Readonly<{ fullName: string; isGuest: boolean }>): JSX.Element {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" to={isGuest ? '/' : '/cau-hoi'}>
          <span className="brand-mark" aria-hidden="true">★</span>
          <span>{messages.appName}</span>
        </Link>
        <div className="site-header-actions">
          <nav className="site-nav" aria-label={messages.layout.mainNavigation}>
            {isGuest ? (
              <NavLink to="/tai-khoan/dang-ky">{messages.common.signUp}</NavLink>
            ) : (
              <>
                <NavLink to="/cau-hoi">
                  <ClipboardList aria-hidden="true" />
                  <span>{messages.layout.questions}</span>
                </NavLink>
                <NavLink to="/xep-hang">
                  <Trophy aria-hidden="true" />
                  <span>{messages.layout.leaderboard}</span>
                </NavLink>
              </>
            )}
          </nav>
          {!isGuest && (
            <NavLink className="site-account" to="/nguoi-dung" title={fullName}>
              <UserRound aria-hidden="true" />
              <span>{fullName}</span>
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}

export default function DemoLayout(): JSX.Element {
  const [attempt, setAttempt] = useState<DemoAttempt>();
  const { answers, isPublished, fullName } = attempt ?? initialAttempt;
  const { pathname } = useLocation();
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

  const pagePath = pathname.replace(/\/$/, '') || '/';
  const isGuest = pagePath === '/' || pagePath.startsWith('/tai-khoan/') || pagePath === '/xep-hang/khach';

  return (
    <>
      <SiteHeader fullName={fullName} isGuest={isGuest} />
      <Outlet context={demo} />
      <footer className="site-footer" data-signed-in={!isGuest}>
        <div className="site-footer-inner">
          <span>{messages.familyName}</span>
          <Link to="/demo">{messages.layout.demoIndex}</Link>
        </div>
      </footer>
    </>
  );
}
