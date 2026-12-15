import { db } from "./schema";

export async function seedIfEmpty() {
  const count = await db.categories.count();
  if (count > 0) return;

  await db.categories.bulkAdd([
    { id: "math", name: "Matematika", nameRu: "Математика", nameEn: "Mathematics", icon: "🔢", color: "#6D28D9", sortOrder: 1, active: true },
    { id: "eng", name: "Ingliz tili", nameRu: "Английский", nameEn: "English", icon: "🇬🇧", color: "#FF6B35", sortOrder: 2, active: true },
    { id: "hist", name: "Tarix", nameRu: "История", nameEn: "History", icon: "🏛️", color: "#FFD166", sortOrder: 3, active: true },
    { id: "geo", name: "Geografiya", nameRu: "География", nameEn: "Geography", icon: "🌍", color: "#2DD4BF", sortOrder: 4, active: true },
    { id: "sci", name: "Fan", nameRu: "Наука", nameEn: "Science", icon: "🔬", color: "#8B5CF6", sortOrder: 5, active: true },
    { id: "it", name: "IT", nameRu: "ИТ", nameEn: "IT", icon: "💻", color: "#0EA5E9", sortOrder: 6, active: true },
  ] as any);

  const now = Date.now();
  await db.questions.bulkAdd([
    {
      id: "q1", type: "single-choice",
      content: { text: "Yer yuzidagi eng katta okean qaysi?", options: [
        { id: "a", text: "Tinch okeani" }, { id: "b", text: "Atlantika" },
        { id: "c", text: "Hind" }, { id: "d", text: "Shimoliy Muz" }
      ], correctOptionId: "a" },
      explanation: "Tinch okeani eng katta okean.",
      categoryId: "geo", difficulty: "easy", tags: ["geography"], points: 1000, timeLimit: 20,
      version: 1, createdAt: now, updatedAt: now, archived: false
    },
    {
      id: "q2", type: "true-false",
      content: { statement: "Quyosh Yerning sun'iy yo'ldoshi.", correct: false },
      explanation: "Quyosh yulduz, Oy esa Yerning yo'ldoshi.",
      categoryId: "sci", difficulty: "easy", tags: ["space"], points: 1000, timeLimit: 15,
      version: 1, createdAt: now, updatedAt: now, archived: false
    },
    {
      id: "q3", type: "numeric",
      content: { text: "12 × 12 = ?", correct: 144, tolerance: 0 },
      explanation: "144.",
      categoryId: "math", difficulty: "easy", tags: ["math"], points: 1000, timeLimit: 15,
      version: 1, createdAt: now, updatedAt: now, archived: false
    },
  ] as any);

  await db.quizzes.bulkAdd([
    {
      id: "quiz1", title: "Umumiy bilimlar", description: "Geografiya, fan va matematika testi.",
      categoryId: "sci", tags: ["general"], difficulty: "mixed",
      questionIds: ["q1", "q2", "q3"],
      scoringConfig: { maxBasePoints: 1000, speedBonus: 200 },
      timerConfig: { mode: "per-question" },
      feedbackMode: "immediate", passThreshold: 70,
      status: "published", version: 1, createdAt: now, updatedAt: now
    }
  ] as any);

  await db.profiles.add({
    id: "me", nickname: "Mehmon", avatar: "robot-1",
    language: "uz", interests: ["math", "it"], createdAt: now, archived: false
  });
}
