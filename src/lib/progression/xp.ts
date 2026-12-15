import { db } from "@/lib/db/schema";

export const XP_RULES = {
  correctAnswer: 10,
  completedQuiz: 20,
  firstInCategory: 25,
  reviewedMistake: 10,
};

export async function awardXP(profileId: string, amount: number, reason: string, eventKey: string) {
  const exists = await db.xpEvents.where("eventKey").equals(eventKey).first();
  if (exists) return null;
  const id = "xp-" + eventKey;
  await db.xpEvents.add({ id, profileId, amount, reason, eventKey, createdAt: Date.now() });
  return { id, amount };
}

export async function getTotalXP(profileId: string): Promise<number> {
  const events = await db.xpEvents.where("profileId").equals(profileId).toArray();
  return events.reduce((s, e) => s + e.amount, 0);
}

export function levelFromXP(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

export function xpForLevel(level: number): number {
  return 100 * Math.pow(level - 1, 2);
}

export function progressToNextLevel(xp: number): { level: number; current: number; needed: number; percent: number } {
  const level = levelFromXP(xp);
  const cur = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const current = xp - cur;
  const needed = next - cur;
  return { level, current, needed, percent: Math.min(100, Math.round((current / needed) * 100)) };
}
