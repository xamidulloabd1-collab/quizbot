import { db } from "@/lib/db/schema";

export interface AchievementDef {
  id: string; name: string; desc: string; icon: string;
  check: (ctx: AchievementContext) => Promise<boolean> | boolean;
}

export interface AchievementContext {
  profileId: string;
  eventType: "quiz-completed" | "quiz-created" | "tournament-created" | "mistake-reviewed" | "category-played";
  payload?: any;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "first-quiz", name: "Birinchi test", icon: "🎯",
    desc: "Birinchi testni tugatdingiz",
    check: async (c) => {
      if (c.eventType !== "quiz-completed") return false;
      const count = await db.xpEvents.where("profileId").equals(c.profileId).filter(e => e.reason === "completed-quiz").count();
      return count >= 1;
    }
  },
  {
    id: "first-creation", name: "Yaratuvchi", icon: "🧩",
    desc: "Birinchi testni yaratdingiz",
    check: (c) => c.eventType === "quiz-created"
  },
  {
    id: "perfect", name: "Mukammal", icon: "⭐",
    desc: "100% aniqlik bilan tugatdingiz",
    check: (c) => c.eventType === "quiz-completed" && (c.payload?.accuracy ?? 0) === 100
  },
  {
    id: "tournament-host", name: "Turnir mezboni", icon: "🏆",
    desc: "Birinchi turnirni tashkil qildingiz",
    check: (c) => c.eventType === "tournament-created"
  },
  {
    id: "mistake-reviewer", name: "Xatolarni o'rganuvchi", icon: "📖",
    desc: "Xatolarni ko'rib chiqdingiz",
    check: (c) => c.eventType === "mistake-reviewed"
  },
  {
    id: "category-explorer", name: "Kashfiyotchi", icon: "🧭",
    desc: "3 xil kategoriyada o'ynadingiz",
    check: async (c) => {
      if (c.eventType !== "category-played") return false;
      const events = await db.xpEvents.where("profileId").equals(c.profileId).toArray();
      const cats = new Set(events.map(e => e.reason.split(":")[1]).filter(Boolean));
      return cats.size >= 3;
    }
  },
];

export async function checkAndAwardAchievements(ctx: AchievementContext) {
  const earned: string[] = [];
  for (const a of ACHIEVEMENTS) {
    const already = await db.achievements.where("profileId").equals(ctx.profileId).filter(e => e.achievementId === a.id).first();
    if (already) continue;
    try {
      if (await a.check(ctx)) {
        await db.achievements.add({
          id: "ach-" + ctx.profileId + "-" + a.id,
          profileId: ctx.profileId,
          achievementId: a.id,
          earnedAt: Date.now(),
        });
        earned.push(a.id);
      }
    } catch {}
  }
  return earned;
}

export function getAchievementDef(id: string) {
  return ACHIEVEMENTS.find(a => a.id === id);
}
