export interface ScoreInput {
  maxBasePoints: number; correctness: number;
  maxSpeedBonus: number; remainingTimeRatio: number; speedBonusEnabled: boolean;
}
export interface ScoreOutput { base: number; speedBonus: number; total: number; }

export function computeScore(i: ScoreInput): ScoreOutput {
  const c = Math.max(0, Math.min(1, i.correctness));
  const base = Math.round(i.maxBasePoints * c);
  const bonus = i.speedBonusEnabled && c === 1
    ? Math.round(i.maxSpeedBonus * Math.max(0, Math.min(1, i.remainingTimeRatio)))
    : 0;
  return { base, speedBonus: bonus, total: base + bonus };
}

export function multipleSelectCorrectness(selected: string[], correct: string[], partial: boolean): number {
  const sel = new Set(selected), cor = new Set(correct);
  let right = 0, wrong = 0;
  sel.forEach(id => cor.has(id) ? right++ : wrong++);
  if (!partial) return right === cor.size && wrong === 0 ? 1 : 0;
  const totalCorrect = cor.size, totalIncorrect = Math.max(1, cor.size + wrong - right);
  return Math.max(0, Math.min(1, right / totalCorrect - wrong / totalIncorrect));
}
