"use client";
import { useEffect, useState } from "react";
import { db, XPEvent, Quiz } from "@/lib/db/schema";
import { useApp } from "@/lib/store/useApp";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { progressToNextLevel, getTotalXP } from "@/lib/progression/xp";

const COLORS = ["#6D28D9", "#FF6B35", "#FFD166", "#2DD4BF", "#8B5CF6", "#0EA5E9"];

export default function Insights() {
  const { activeProfileId } = useApp();
  const [xp, setXp] = useState<XPEvent[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [total, setTotal] = useState(0);
  const [daily, setDaily] = useState<any[]>([]);
  const [byReason, setByReason] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const events = await db.xpEvents.where("profileId").equals(activeProfileId).toArray();
      setXp(events);
      setTotal(events.reduce((s, e) => s + e.amount, 0));

      const byDay: Record<string, number> = {};
      events.forEach(e => {
        const d = new Date(e.createdAt).toISOString().slice(0, 10);
        byDay[d] = (byDay[d] || 0) + e.amount;
      });
      setDaily(Object.entries(byDay).map(([day, amount]) => ({ day, amount })).slice(-14));

      const byR: Record<string, number> = {};
      events.forEach(e => { byR[e.reason] = (byR[e.reason] || 0) + e.amount; });
      setByReason(Object.entries(byR).map(([name, value]) => ({ name, value })));

      const qz = await db.quizzes.toArray();
      setQuizzes(qz);
    })();
  }, [activeProfileId]);

  const lvl = progressToNextLevel(total);

  return (
    <main className="min-h-screen p-3 sm:p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6">📈 O'rganish tahlili</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-6">
          <Stat label="Jami XP" value={total}/>
          <Stat label="Daraja" value={lvl.level}/>
          <Stat label="Keyingi daraja" value={lvl.needed - lvl.current}/>
          <Stat label="Faol kunlar" value={daily.length}/>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <h2 className="font-black mb-3">Daraja progressi</h2>
          <div className="h-3 bg-violet-200 dark:bg-violet-900 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-arena-purple to-arena-orange transition-all"
              style={{ width: `${lvl.percent}%` }}/>
          </div>
          <p className="text-xs mt-2 text-violet-600 dark:text-violet-300">
            {lvl.current} / {lvl.needed} XP ({lvl.percent}%)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6">
            <h2 className="font-black mb-3">Kunlik XP</h2>
            {daily.length === 0 ? (
              <p className="text-sm text-violet-600 dark:text-violet-300 py-8 text-center">Ma'lumot yo'q. Test o'ynang!</p>
            ) : (
              <div style={{ height: 260 }}>
                <ResponsiveContainer>
                  <BarChart data={daily}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#c4b5fd" opacity={0.3}/>
                    <XAxis dataKey="day" tick={{ fontSize: 11 }}/>
                    <YAxis tick={{ fontSize: 11 }}/>
                    <Tooltip/>
                    <Bar dataKey="amount" fill="#6D28D9" radius={[6,6,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6">
            <h2 className="font-black mb-3">XP manbalari</h2>
            {byReason.length === 0 ? (
              <p className="text-sm text-violet-600 dark:text-violet-300 py-8 text-center">Ma'lumot yo'q</p>
            ) : (
              <div style={{ height: 260 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={byReason} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                      {byReason.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
                    </Pie>
                    <Tooltip/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mt-4">
          <h2 className="font-black mb-3">Testlar ({quizzes.length})</h2>
          {quizzes.map(q => (
            <div key={q.id} className="flex justify-between items-center p-3 bg-violet-100 dark:bg-violet-900/30 rounded-xl mb-2">
              <span className="font-bold text-sm sm:text-base truncate">{q.title}</span>
              <span className="text-xs whitespace-nowrap">{q.questionIds.length} savol</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div className="bg-white dark:bg-white/5 rounded-2xl p-3 sm:p-5 text-center">
      <div className="text-[10px] sm:text-xs text-violet-600 dark:text-violet-300 mb-1">{label}</div>
      <div className="text-xl sm:text-3xl font-black font-mono-score text-arena-purple">{value}</div>
    </div>
  );
}
