"use client";
import { useEffect, useState } from "react";
import { db, XPEvent } from "@/lib/db/schema";

export default function Leaderboards() {
  const [rows, setRows] = useState<{ profileId: string; total: number }[]>([]);
  useEffect(() => {
    db.xpEvents.toArray().then(events => {
      const map: Record<string, number> = {};
      events.forEach(e => { map[e.profileId] = (map[e.profileId] || 0) + e.amount; });
      setRows(Object.entries(map).map(([profileId, total]) => ({ profileId, total })).sort((a,b) => b.total - a.total));
    });
  }, []);
  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-black mb-6">🏆 Reyting</h1>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6">
          {rows.map((r, i) => (
            <div key={r.profileId} className="flex items-center justify-between p-3 bg-violet-100 dark:bg-violet-900/30 rounded-xl mb-2">
              <div className="flex items-center gap-3">
                <span className="font-black text-lg w-8">{i + 1}.</span>
                <span className="font-bold">{r.profileId}</span>
              </div>
              <span className="font-mono-score font-black text-arena-purple">{r.total} XP</span>
            </div>
          ))}
          {rows.length === 0 && <p className="text-sm text-violet-600 dark:text-violet-300 text-center py-6">Hozircha ma'lumot yo'q</p>}
        </div>
      </div>
    </main>
  );
}
