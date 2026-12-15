"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { db, Quiz } from "@/lib/db/schema";
import { seedIfEmpty } from "@/lib/db/seed";
import { seedMoreQuestions } from "@/lib/db/seed-questions";
import { Button } from "@/components/ui/Button";
import { useApp } from "@/lib/store/useApp";
import { Quizzy } from "@/components/mascot/Quizzy";
import { QuizBotLogo } from "@/components/brand/Logo";

export default function Arena() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [nickname, setNickname] = useState("Mehmon");
  const [totalQ, setTotalQ] = useState(0);
  const { activeProfileId } = useApp();

  useEffect(() => {
    (async () => {
      await seedIfEmpty();
      await seedMoreQuestions();
      const [qs, p] = await Promise.all([db.quizzes.toArray(), db.profiles.get(activeProfileId)]);
      setQuizzes(qs);
      if (p) setNickname(p.nickname);
      setTotalQ(await db.questions.count());
    })();
  }, [activeProfileId]);

  return (
    <main className="min-h-screen p-3 sm:p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-3">
            <div className="hidden sm:block"><QuizBotLogo size={44}/></div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black">Arena Hub</h1>
              <p className="text-xs sm:text-sm text-violet-600 dark:text-violet-300">
                Salom, {nickname}! · {totalQ} savol mavjud
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href="/creator" className="flex-1 sm:flex-initial"><Button className="w-full">+ Yaratish</Button></Link>
            <Link href="/discover" className="flex-1 sm:flex-initial"><Button variant="secondary" className="w-full">Kashf</Button></Link>
          </div>
        </header>

        <nav className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3 mb-6 sm:mb-8">
          {[
            ["🎯","O'ynash","/arena"],["🧩","Yaratish","/creator"],["🏆","Musobaqa","/tournaments"],
            ["🏅","Yutuqlar","/achievements"],["📚","Bank","/question-bank"]
          ].map(([i,n,h]) => (
            <Link key={h} href={h as string}
              className="bg-white/70 dark:bg-white/5 rounded-2xl p-3 sm:p-4 text-center hover:scale-105 transition">
              <div className="text-xl sm:text-2xl mb-1">{i}</div>
              <div className="text-xs sm:text-sm font-bold">{n}</div>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <Quizzy mood="welcome" size={48}/>
          <p className="text-base sm:text-lg font-bold">Bugun nima o'rganamiz?</p>
        </div>

        <h2 className="text-lg sm:text-xl font-black mb-3 sm:mb-4">Siz uchun tavsiya etilganlar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {quizzes.map(q => (
            <Link key={q.id} href={`/quiz/${q.id}`}
              className="bg-white dark:bg-white/5 rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-2xl transition border-2 border-transparent hover:border-arena-purple">
              <div className="text-3xl sm:text-4xl mb-2">🎲</div>
              <h3 className="text-lg sm:text-xl font-black mb-1">{q.title}</h3>
              <p className="text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-3 line-clamp-2">{q.description}</p>
              <div className="flex gap-2 text-xs">
                <span className="bg-violet-100 dark:bg-violet-900 px-2 py-1 rounded">{q.questionIds.length} savol</span>
                <span className="bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded">{q.difficulty}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
