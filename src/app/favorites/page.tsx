"use client";
import { useEffect, useState } from "react";
import { db, Quiz } from "@/lib/db/schema";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Favorites() {
  const [favs, setFavs] = useState<string[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    db.favorites.toArray().then(f => setFavs(f.map(x => x.quizId)));
    db.quizzes.toArray().then(setQuizzes);
  }, []);

  async function toggle(qid: string) {
    const existing = await db.favorites.where("quizId").equals(qid).first();
    if (existing) await db.favorites.delete(existing.id);
    else await db.favorites.add({ id: "fav-" + qid, quizId: qid });
    setFavs(await db.favorites.toArray().then(f => f.map(x => x.quizId)));
  }

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black mb-6">⭐ Sevimlilar</h1>
        <div className="grid md:grid-cols-3 gap-4">
          {quizzes.map(q => (
            <div key={q.id} className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-lg">
              <Link href={`/quiz/${q.id}`}>
                <h3 className="font-black text-lg mb-1">{q.title}</h3>
              </Link>
              <Button size="sm" variant={favs.includes(q.id) ? "gold" : "secondary"}
                onClick={() => toggle(q.id)} className="mt-3 w-full">
                {favs.includes(q.id) ? "⭐ Olib tashlash" : "☆ Saqlash"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
