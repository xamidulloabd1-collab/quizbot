"use client";
import { useEffect, useState, useMemo } from "react";
import { db, Quiz, Category } from "@/lib/db/schema";
import { seedIfEmpty } from "@/lib/db/seed";
import Fuse from "fuse.js";
import Link from "next/link";

export default function Discover() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);

  useEffect(() => {
    seedIfEmpty()
      .then(() => Promise.all([db.quizzes.toArray(), db.categories.toArray()]))
      .then(([qz, c]) => { setQuizzes(qz); setCats(c); });
  }, []);

  const fuse = useMemo(() => new Fuse(quizzes, { keys: ["title", "description", "tags"] }), [quizzes]);
  const list = (q ? fuse.search(q).map(r => r.item) : quizzes).filter(x => !cat || x.categoryId === cat);

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black mb-6">🔍 Kashf qilish</h1>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Qidirish..."
          className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-white dark:bg-white/10 mb-4"/>
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setCat(null)}
            className={`px-3 py-1.5 rounded-lg text-sm font-bold ${!cat ? "bg-arena-purple text-white" : "bg-white dark:bg-white/10"}`}>
            Hammasi
          </button>
          {cats.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-bold ${cat === c.id ? "bg-arena-purple text-white" : "bg-white dark:bg-white/10"}`}>
              {c.icon} {c.name}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {list.map(qz => (
            <Link key={qz.id} href={`/quiz/${qz.id}`}
              className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition">
              <h3 className="font-black text-lg mb-1">{qz.title}</h3>
              <p className="text-sm text-violet-600 dark:text-violet-300 mb-3">{qz.description}</p>
              <div className="flex gap-2 text-xs">
                <span className="bg-violet-100 dark:bg-violet-900 px-2 py-1 rounded">{qz.questionIds.length} savol</span>
                <span className="bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded">{qz.difficulty}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
