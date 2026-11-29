import { messages } from '../i18n/messages';

export type LeaderboardEntry = Readonly<{ name: string; score: number }>;
export type RankedEntry = LeaderboardEntry & Readonly<{ isPlayer: boolean }>;
export type Standing = Readonly<{ rank: number; total: number }>;
export type PackResult = Readonly<{
  packId: string;
  leaders: readonly LeaderboardEntry[];
  playerScore: number;
}>;

/** Demo results of ended packs; the player's score is fixed because those packs can no longer be played. */
export const packResults: readonly PackResult[] = [
  {
    packId: 'pack-0',
    leaders: [
      { name: messages.exampleLeaders.first, score: 4 },
      { name: messages.exampleLeaders.third, score: 3.5 },
      { name: messages.exampleLeaders.second, score: 2.5 },
    ],
    playerScore: 3.5,
  },
  {
    packId: 'pack-intro',
    leaders: [
      { name: messages.exampleLeaders.second, score: 5 },
      { name: messages.exampleLeaders.first, score: 4.5 },
      { name: messages.exampleLeaders.fourth, score: 4 },
    ],
    playerScore: 4,
  },
];

/** Leaders first, then the player when joined; on equal scores the player ranks after the others. */
export function rankEntries(
  leaders: readonly LeaderboardEntry[],
  playerScore: number,
  isJoined: boolean,
): readonly RankedEntry[] {
  const entries: RankedEntry[] = leaders.map((leader) => ({ ...leader, isPlayer: false }));
  if (isJoined) entries.push({ name: messages.examplePlayerName, score: playerScore, isPlayer: true });
  return entries.sort((first, second) => second.score - first.score);
}

/** Where the player would rank among the leaders, whether or not they have joined. */
export function estimateStanding(leaders: readonly LeaderboardEntry[], playerScore: number): Standing {
  return {
    rank: leaders.filter((leader) => leader.score >= playerScore).length + 1,
    total: leaders.length + 1,
  };
}

/** Overall board: each person's scores summed across the given pack results. */
export function sumResults(results: readonly PackResult[]): Readonly<{
  leaders: readonly LeaderboardEntry[];
  playerScore: number;
}> {
  const totals = new Map<string, number>();
  for (const { leaders } of results) {
    for (const { name, score } of leaders) totals.set(name, (totals.get(name) ?? 0) + score);
  }
  return {
    leaders: [...totals].map(([name, score]) => ({ name, score })),
    playerScore: results.reduce((total, { playerScore }) => total + playerScore, 0),
  };
}

/** First letter of a display name, shown as the avatar until profile photos exist. */
export function initialOf(name: string): string {
  const [letter = ''] = Array.from(name.trim());
  return letter.toLocaleUpperCase(messages.locale);
}

const scoreFormat = new Intl.NumberFormat(messages.locale);

export function formatScore(score: number): string {
  return scoreFormat.format(score);
}
