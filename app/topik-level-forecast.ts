export type TopikLevelForecast = {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  passScore: number;
  estimatedTotal: number;
  readinessPercent: number;
  remainingCombined: number;
  achievable: boolean;
  shortfallAfterMaximum: number;
};

const topikOneGoals = [
  { level: 1 as const, passScore: 80 },
  { level: 2 as const, passScore: 140 },
];

const topikTwoGoals = [
  { level: 3 as const, passScore: 120 },
  { level: 4 as const, passScore: 150 },
  { level: 5 as const, passScore: 190 },
  { level: 6 as const, passScore: 230 },
];

export function buildTopikLevelForecasts(currentScore: number, level: string): TopikLevelForecast[] {
  const score = Math.min(100, Math.max(0, Math.round(currentScore)));
  const isTopikOne = level === "TOPIK I";
  const estimatedTotal = score * (isTopikOne ? 2 : 3);

  return (isTopikOne ? topikOneGoals : topikTwoGoals).map((goal) => {
    const remainingCombined = Math.max(0, goal.passScore - score);
    return {
      ...goal,
      estimatedTotal,
      readinessPercent: Math.min(100, Math.round((estimatedTotal / goal.passScore) * 100)),
      remainingCombined,
      achievable: remainingCombined <= 200,
      shortfallAfterMaximum: Math.max(0, remainingCombined - 200),
    };
  });
}
