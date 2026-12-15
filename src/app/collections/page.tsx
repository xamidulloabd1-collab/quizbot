"use client";
import { useEffect, useState } from "react";
import { db, Quiz } from "@/lib/db/schema";
import Link from "next/link";

export default function Collections() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  useEffect(() => { db.quizzes.toArray().then(setQuizzes); }, []);
  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black mb-6">📚 To'plamlar</h1>
        <div className="grid md:grid-cols-3 gap-4">
          {quizzes.map(q => (
            <Link key={q.id} href={`/quiz/${q.id}`}
              className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition">
              <div className="text-4xl mb-2">📚</div>
              <h3 className="font-black text-lg mb-1">{q.title}</h3>
              <p className="text-sm text-violet-600 dark:text-violet-300">{q.questionIds.length} savol</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
