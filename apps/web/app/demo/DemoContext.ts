import { useOutletContext } from 'react-router';

export const profileNameMaxLength = 80;

export type DemoContext = Readonly<{
  answers: Readonly<Record<number, string>>;
  score: number;
  answeredCount: number;
  openQuestion: (questionNumber: number) => void;
  submitAnswer: (questionNumber: number, answer: string) => void;
  isPublished: boolean;
  setPublished: (isPublished: boolean) => void;
  fullName: string;
  setFullName: (fullName: string) => boolean;
  reset: () => void;
  signOut: () => void;
}>;

export function useDemo(): DemoContext {
  return useOutletContext<DemoContext>();
}
