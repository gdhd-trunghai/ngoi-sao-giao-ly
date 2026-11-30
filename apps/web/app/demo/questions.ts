import questionsData from '../data/questions.json';
import { messages } from '../i18n/messages';
import quizOne from '../quiz/quiz-1.json';
import quizTwo from '../quiz/quiz-2.json';

type Question = Readonly<{
  number: number;
  prompt: string;
  options: readonly string[];
  correct: string;
  points: number;
}>;

type QuizFile = Readonly<{
  questions: readonly Readonly<{
    id: number;
    question: string;
    options: readonly Readonly<{ id: string; text: string }>[];
    correctAnswer: string;
  }>[];
}>;

function toQuestion({ id, question, options, correctAnswer }: QuizFile['questions'][number]): Question {
  const correctOption = options.find((option) => option.id === correctAnswer);
  return {
    number: id,
    prompt: question,
    options: options.map(({ text }) => text),
    correct: correctOption?.text ?? '',
    points: questionsData.questionPoints,
  };
}

export const questions: readonly Question[] = [...quizOne.questions, ...quizTwo.questions].map(toQuestion);

export const maximumScore = questions.reduce((total, question) => total + question.points, 0);

export const { sampleAnswers }: Readonly<{ sampleAnswers: Readonly<Record<number, string>> }> = questionsData;

export const statusLabels = messages.status;

export function answerStatus(answer: string | undefined, question: Question): keyof typeof statusLabels {
  if (answer === undefined) return 'pending';
  return answer === question.correct ? 'correct' : 'incorrect';
}
