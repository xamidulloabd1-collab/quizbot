"use client";
import { useEffect, useState } from "react";
import { db, Quiz } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function CreatorList() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  useEffect(() => { db.quizzes.toArray().then(setQuizzes); }, []);

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black">Creator Studio</h1>
          <Link href="/creator/new"><Button>+ Yangi test</Button></Link>
        </header>
        <div className="grid md:grid-cols-3 gap-4">
          {quizzes.map(q => (
            <Link key={q.id} href={`/creator/${q.id}`}
              className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition">
              <h3 className="font-black text-lg mb-1">{q.title}</h3>
              <p className="text-sm text-violet-600 dark:text-violet-300 mb-2">{q.questionIds.length} savol</p>
              <span className="text-xs bg-violet-100 dark:bg-violet-900 px-2 py-1 rounded">{q.status}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
