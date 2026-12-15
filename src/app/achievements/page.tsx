"use client";
import { useEffect, useState } from "react";
import { db, EarnedAchievement } from "@/lib/db/schema";
import { useApp } from "@/lib/store/useApp";

const ACHIEVEMENTS = [
  { id: "first-quiz", name: "Birinchi test", icon: "🎯", desc: "Birinchi testni tugatdingiz" },
  { id: "first-creation", name: "Yaratuvchi", icon: "🧩", desc: "Birinchi testni yaratdingiz" },
  { id: "perfect", name: "Mukammal", icon: "⭐", desc: "Testni 100% aniqlik bilan tugatdingiz" },
  { id: "math-explorer", name: "Matematik kashfiyotchi", icon: "🔢", desc: "Matematika bo'yicha 5 ta test" },
  { id: "it-explorer", name: "IT kashfiyotchi", icon: "💻", desc: "IT bo'yicha 5 ta test" },
  { id: "tournament-host", name: "Turnir mezboni", icon: "🏆", desc: "Birinchi turnirni tashkil qildingiz" },
];

export default function Achievements() {
  const { activeProfileId } = useApp();
  const [earned, setEarned] = useState<EarnedAchievement[]>([]);

  useEffect(() => {
    db.achievements.where("profileId").equals(activeProfileId).toArray().then(setEarned);
  }, [activeProfileId]);

  const earnedIds = new Set(earned.map(e => e.achievementId));

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black mb-8">🏅 Yutuqlar</h1>
        <div className="grid md:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map(a => {
            const has = earnedIds.has(a.id);
            return (
              <div key={a.id} className={`bg-white dark:bg-white/5 rounded-2xl p-6 shadow-lg ${has ? "" : "opacity-50"}`}>
                <div className="text-5xl mb-3">{has ? a.icon : "🔒"}</div>
                <h3 className="font-black text-lg mb-1">{a.name}</h3>
                <p className="text-sm text-violet-600 dark:text-violet-300">{a.desc}</p>
                {has && <span className="inline-block mt-3 text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">✓ Olingan</span>}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
