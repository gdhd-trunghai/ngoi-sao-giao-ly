import { messages } from '../i18n/messages';

export type LeaderboardEntry = Readonly<{ name: string; score: number }>;

export const exampleLeaders: readonly LeaderboardEntry[] = [
  { name: messages.exampleLeaders.first, score: 7.5 },
  { name: messages.exampleLeaders.second, score: 7.25 },
  { name: messages.exampleLeaders.third, score: 7.25 },
];

const scoreFormat = new Intl.NumberFormat(messages.locale);

export function formatScore(score: number): string {
  return scoreFormat.format(score);
}
