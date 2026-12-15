"use client";
import { useEffect, useState } from "react";
import { db, XPEvent, Certificate } from "@/lib/db/schema";
import { useApp } from "@/lib/store/useApp";

export default function History() {
  const { activeProfileId } = useApp();
  const [xp, setXp] = useState<XPEvent[]>([]);
  const [certs, setCerts] = useState<Certificate[]>([]);

  useEffect(() => {
    db.xpEvents.where("profileId").equals(activeProfileId).toArray().then(setXp);
    db.certificates.where("profileId").equals(activeProfileId).toArray().then(setCerts);
  }, [activeProfileId]);

  const total = xp.reduce((s, e) => s + e.amount, 0);
  const level = Math.floor(Math.sqrt(total / 100)) + 1;

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black mb-8">👤 Profil</h1>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4">
          <h2 className="font-black mb-2">Daraja: {level}</h2>
          <p className="text-sm text-violet-600 dark:text-violet-300 mb-3">Jami XP: {total}</p>
          <div className="h-2 bg-violet-200 dark:bg-violet-900 rounded-full overflow-hidden">
            <div className="h-full bg-arena-purple" style={{ width: `${Math.min(100, (total % 100))}%` }}/>
          </div>
        </div>

        <h2 className="font-black mb-3">Sertifikatlar</h2>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6">
          {certs.map(c => (
            <div key={c.id} className="p-3 bg-violet-100 dark:bg-violet-900/30 rounded-xl mb-2">
              <span className="font-black">{c.quizTitle}</span> — {c.score}
            </div>
          ))}
          {certs.length === 0 && <p className="text-sm text-violet-600 dark:text-violet-300">Hozircha sertifikatlar yo'q</p>}
        </div>
      </div>
    </main>
  );
}
