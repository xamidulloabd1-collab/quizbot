"use client";
import { useEffect, useState } from "react";
import { db, Tournament } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function Tournaments() {
  const [tours, setTours] = useState<Tournament[]>([]);
  const r = useRouter();
  useEffect(() => { db.tournaments.toArray().then(setTours); }, []);

  async function create() {
    const id = "tour-" + Date.now();
    await db.tournaments.add({
      id, name: "Yangi turnir", format: "elimination",
      participantIds: [], quizId: "quiz1", status: "draft", matches: [], createdAt: Date.now()
    });
    r.push(`/tournaments/${id}`);
  }

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black">🏆 Turnirlar</h1>
          <Button onClick={create}>+ Yangi turnir</Button>
        </header>
        <div className="grid md:grid-cols-3 gap-4">
          {tours.map(t => (
            <div key={t.id} className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-lg cursor-pointer hover:shadow-2xl"
              onClick={() => r.push(`/tournaments/${t.id}`)}>
              <h3 className="font-black text-lg mb-1">{t.name}</h3>
              <p className="text-sm text-violet-600 dark:text-violet-300 mb-2">{t.format}</p>
              <span className="text-xs bg-violet-100 dark:bg-violet-900 px-2 py-1 rounded">{t.status}</span>
              <p className="text-xs mt-2">{t.participantIds.length} ishtirokchi</p>
            </div>
          ))}
          {tours.length === 0 && (
            <p className="col-span-3 text-center text-violet-600 dark:text-violet-300 py-10">Hozircha turnirlar yo'q</p>
          )}
        </div>
      </div>
    </main>
  );
}
