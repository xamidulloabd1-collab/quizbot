"use client";
import { useEffect, useState } from "react";
import { db, Question } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

export default function Practice() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    db.questions.limit(10).toArray().then(setQuestions);
  }, []);

  const current = questions[idx];

  function check() {
    if (!current) return;
    const content: any = current.content;
    let ok = false;
    if (current.type === "single-choice") ok = answer === content.correctOptionId;
    else if (current.type === "true-false") ok = (answer === "true") === content.correct;
    else if (current.type === "numeric") ok = Number(answer) === content.correct;
    toast[ok ? "success" : "error"](ok ? "To'g'ri! 🎉" : "Xato ❌");
    setAnswer("");
    if (idx + 1 >= questions.length) setDone(true);
    else setIdx(i => i + 1);
  }

  if (done) return (
    <main className="min-h-screen p-6 flex items-center justify-center bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="bg-white dark:bg-white/5 rounded-2xl p-10 text-center max-w-md">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-2xl font-black mb-2">Mashq tugadi!</h1>
        <Button onClick={() => { setIdx(0); setDone(false); }}>Yana mashq qilish</Button>
      </div>
    </main>
  );

  if (!current) return <div className="p-10">Yuklanmoqda...</div>;

  const content: any = current.content;

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-black mb-2">🎯 Mashq</h1>
        <p className="text-sm text-violet-600 dark:text-violet-300 mb-6">Savol {idx + 1} / {questions.length}</p>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-8 mb-4">
          <h2 className="text-2xl font-black mb-6">{content.text || content.statement}</h2>
          {current.type === "single-choice" && (
            <div className="grid grid-cols-2 gap-3">
              {content.options.map((o: any, i: number) => (
                <button key={o.id} onClick={() => setAnswer(o.id)}
                  className={`tile-${i+1} text-white font-bold py-4 rounded-2xl ${answer === o.id ? "ring-4 ring-arena-gold" : ""}`}>
                  {o.text}
                </button>
              ))}
            </div>
          )}
          {current.type === "true-false" && (
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setAnswer("true")} className={`tile-4 text-white font-bold py-4 rounded-2xl ${answer === "true" ? "ring-4 ring-arena-gold" : ""}`}>✓ To'g'ri</button>
              <button onClick={() => setAnswer("false")} className={`tile-1 text-white font-bold py-4 rounded-2xl ${answer === "false" ? "ring-4 ring-arena-gold" : ""}`}>✗ Noto'g'ri</button>
            </div>
          )}
          {current.type === "numeric" && (
            <input type="number" value={answer} onChange={e => setAnswer(e.target.value)}
              className="w-full px-4 py-4 rounded-2xl border-2 border-violet-200 dark:border-violet-800 bg-transparent text-lg"/>
          )}
        </div>
        <Button onClick={check} disabled={!answer} size="lg" className="w-full">Tekshirish</Button>
      </div>
    </main>
  );
}
