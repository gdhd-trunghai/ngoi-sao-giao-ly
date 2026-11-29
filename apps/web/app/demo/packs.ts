import { messages } from '../i18n/messages';
import quizOne from '../quiz/quiz-1.json';
import quizTwo from '../quiz/quiz-2.json';

export type QuestionPack = Readonly<{
  id: string;
  title: string;
  startsAt: number;
  endsAt: number;
  questionNumbers: readonly number[];
}>;

export type PackPhase = 'upcoming' | 'open' | 'ended';

const SECOND = 1000;
const DAY = 86_400_000;
const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;
const SECONDS_PER_DAY = 86_400;

/** Fixed instant the demo treats as "now" when it renders, so prerendered and hydrated output match. */
export const demoReferenceTime = Date.parse('2026-11-29T09:00:00+07:00');

const introEndedDaysAgo = 12;
const introStartedDaysAgo = 21;
const warmUpEndedDaysAgo = 7;
const warmUpStartedDaysAgo = 14;

type QuizPackFile = Readonly<{
  title: string;
  startTime: string;
  endTime: string;
  questions: readonly Readonly<{ id: number }>[];
}>;

function packFromQuiz(id: string, quiz: QuizPackFile): QuestionPack {
  return {
    id,
    title: quiz.title,
    startsAt: Date.parse(quiz.startTime),
    endsAt: Date.parse(quiz.endTime),
    questionNumbers: quiz.questions.map((question) => question.id),
  };
}

export const questionPacks: readonly QuestionPack[] = [
  {
    id: 'pack-intro',
    title: messages.packs.intro,
    startsAt: demoReferenceTime - introStartedDaysAgo * DAY,
    endsAt: demoReferenceTime - introEndedDaysAgo * DAY,
    questionNumbers: [],
  },
  {
    id: 'pack-0',
    title: messages.packs.warmUp,
    startsAt: demoReferenceTime - warmUpStartedDaysAgo * DAY,
    endsAt: demoReferenceTime - warmUpEndedDaysAgo * DAY,
    questionNumbers: [],
  },
  packFromQuiz('pack-1', quizOne),
  packFromQuiz('pack-2', quizTwo),
];

export function packPhase(pack: QuestionPack, now: number): PackPhase {
  if (now < pack.startsAt) return 'upcoming';
  return now < pack.endsAt ? 'open' : 'ended';
}

/** Packs a player can still see: ended packs are dropped, the rest keep their order by start time. */
export function visiblePacks(packs: readonly QuestionPack[], now: number): readonly QuestionPack[] {
  return packs
    .filter((pack) => packPhase(pack, now) !== 'ended')
    .sort((first, second) => first.startsAt - second.startsAt);
}

export function packOfQuestion(packs: readonly QuestionPack[], questionNumber: number): QuestionPack | undefined {
  return packs.find((pack) => pack.questionNumbers.includes(questionNumber));
}

/** Packs whose time is over, most recently ended first. */
export function endedPacks(packs: readonly QuestionPack[], now: number): readonly QuestionPack[] {
  return packs
    .filter((pack) => packPhase(pack, now) === 'ended')
    .sort((first, second) => second.endsAt - first.endsAt);
}

export type Countdown = Readonly<{ days: number; hours: number; minutes: number; seconds: number }>;

export function toCountdown(remainingMs: number): Countdown {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / SECOND));
  return {
    days: Math.floor(totalSeconds / SECONDS_PER_DAY),
    hours: Math.floor((totalSeconds % SECONDS_PER_DAY) / SECONDS_PER_HOUR),
    minutes: Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE),
    seconds: totalSeconds % SECONDS_PER_MINUTE,
  };
}

const packTimeFormat = new Intl.DateTimeFormat(messages.locale, {
  timeZone: 'Asia/Ho_Chi_Minh',
  hour: '2-digit',
  minute: '2-digit',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour12: false,
});

export function formatPackTime(timestamp: number): string {
  return packTimeFormat.format(timestamp);
}

export function formatRemaining(remainingMs: number): string {
  const { days, hours, minutes } = toCountdown(remainingMs);
  if (days > 0) return messages.quizGrid.remainingDays(days, hours);
  if (hours > 0) return messages.quizGrid.remainingHours(hours, minutes);
  return messages.quizGrid.remainingMinutes(Math.max(1, minutes));
}

const packDateFormat = new Intl.DateTimeFormat(messages.locale, {
  timeZone: 'Asia/Ho_Chi_Minh',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

export function formatPackDate(timestamp: number): string {
  return packDateFormat.format(timestamp);
}
