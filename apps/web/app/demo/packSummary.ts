import type { QuestionPack } from './packs';
import { answerStatus, questions } from './questions';

type Question = (typeof questions)[number];

export type PackSummary = Readonly<{
  questions: readonly Question[];
  answeredCount: number;
  score: number;
  maximumScore: number;
  nextQuestion: Question | undefined;
}>;

export function summarizePack(pack: QuestionPack, answers: Readonly<Record<number, string>>): PackSummary {
  const packQuestions = questions.filter(({ number }) => pack.questionNumbers.includes(number));
  return {
    questions: packQuestions,
    answeredCount: packQuestions.filter(({ number }) => answers[number] !== undefined).length,
    score: packQuestions.reduce(
      (total, question) => answerStatus(answers[question.number], question) === 'correct' ? total + question.points : total,
      0,
    ),
    maximumScore: packQuestions.reduce((total, { points }) => total + points, 0),
    nextQuestion: packQuestions.find(({ number }) => answers[number] === undefined),
  };
}
