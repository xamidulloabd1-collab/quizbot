"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { db, Quiz } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";

export default function QuizDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => { db.quizzes.get(params.id).then(q => setQuiz(q ?? null)); }, [params.id]);
  if (!quiz) return <div className="p-10">Yuklanmoqda...</div>;

  return (
    <main className="min-h-screen p-6 flex items-center justify-center bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-2xl w-full bg-white dark:bg-white/5 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-black mb-3">{quiz.title}</h1>
        <p className="text-violet-600 dark:text-violet-300 mb-6">{quiz.description}</p>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Stat label="Savollar" value={quiz.questionIds.length}/>
          <Stat label="Qiyinlik" value={quiz.difficulty}/>
          <Stat label="O'tish %" value={`${quiz.passThreshold}%`}/>
        </div>
        <Button size="lg" className="w-full" onClick={() => router.push(`/play/${quiz.id}`)}>
          🎮 Boshlash
        </Button>
      </div>
    </main>
  );
}
function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div className="bg-violet-100 dark:bg-violet-900/50 rounded-xl p-4 text-center">
      <div className="text-xs text-violet-600 dark:text-violet-300">{label}</div>
      <div className="text-lg font-black">{String(value)}</div>
    </div>
  );
}
