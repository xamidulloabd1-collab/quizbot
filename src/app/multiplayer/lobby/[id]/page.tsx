"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { db, Quiz, Question } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";

export default function Lobby() {
  const sp = useSearchParams();
  const router = useRouter();
  const quizId = sp.get("quiz") || "quiz1";
  const participants = (sp.get("p") || "").split(",").filter(Boolean);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [currentP, setCurrentP] = useState(0);
  const [idx, setIdx] = useState(0);
  const [turnScore, setTurnScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    (async () => {
      const q = await db.quizzes.get(quizId);
      if (!q) return;
      const qs = await db.questions.bulkGet(q.questionIds);
      setQuestions(qs.filter((x): x is Question => !!x));
      const s: Record<string, number> = {};
      participants.forEach(p => s[p] = 0);
      setScores(s);
    })();
  }, [quizId, participants]);

  const current = questions[idx];
  const currentPlayer = participants[currentP];

  function answer(optId: string) {
    if (!current) return;
    let correct = false;
    if (current.type === "single-choice") correct = optId === current.content.correctOptionId;
    else if (current.type === "true-false") correct = (optId === "true") === current.content.correct;
    const add = correct ? 1000 : 0;
    const ns = { ...scores, [currentPlayer]: (scores[currentPlayer] || 0) + add };
    setScores(ns);
    setTurnScore(ns[currentPlayer]);

    if (currentP + 1 < participants.length) {
      setCurrentP(p => p + 1);
    } else {
      if (idx + 1 >= questions.length) {
        setShowResults(true);
      } else {
        setIdx(i => i + 1);
        setCurrentP(0);
      }
    }
  }

  if (showResults) {
    const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a);
    return (
      <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-black mb-6 text-center">🏆 Natijalar</h1>
          <div className="space-y-3">
            {sorted.map(([p, s], i) => (
              <div key={p} className="flex items-center justify-between bg-white dark:bg-white/5 rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`}</span>
                  <span className="font-black">{p}</span>
                </div>
                <span className="font-mono-score font-black text-arena-purple">{s}</span>
              </div>
            ))}
          </div>
          <Button onClick={() => router.push("/multiplayer")} className="w-full mt-6" variant="gold">Yana o'ynash</Button>
        </div>
      </main>
    );
  }

  if (!current) return <div className="p-10">Yuklanmoqda...</div>;

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-3xl mx-auto">
        <header className="flex justify-between items-center mb-6">
          <div className="text-sm">Savol {idx + 1} / {questions.length}</div>
          <div className="text-lg font-black">🎮 {currentPlayer} navbati</div>
        </header>
        <div className="bg-white dark:bg-white/5 rounded-3xl p-8 mb-4">
          <h2 className="text-2xl font-black text-center mb-6">{current.content.text || current.content.statement}</h2>
          {current.type === "single-choice" && (
            <div className="grid grid-cols-2 gap-3">
              {current.content.options.map((o: any, i: number) => (
                <button key={o.id} onClick={() => answer(o.id)}
                  className={`tile-${i+1} text-white font-bold py-5 rounded-2xl text-lg hover:scale-105`}>
                  {o.text}
                </button>
              ))}
            </div>
          )}
          {current.type === "true-false" && (
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => answer("true")} className="tile-4 text-white font-bold py-5 rounded-2xl">✓ To'g'ri</button>
              <button onClick={() => answer("false")} className="tile-1 text-white font-bold py-5 rounded-2xl">✗ Noto'g'ri</button>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {participants.map(p => (
            <div key={p} className={`p-3 rounded-xl ${p === currentPlayer ? "bg-arena-purple text-white" : "bg-white dark:bg-white/5"}`}>
              <div className="font-bold text-sm">{p}</div>
              <div className="font-mono-score">{scores[p] || 0}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
