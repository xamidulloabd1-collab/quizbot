"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { db, Quiz, Question } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import { computeScore } from "@/lib/scoring/engine";
import { createTimer, remainingMs } from "@/lib/runtime/timer";
import { Quizzy } from "@/components/mascot/Quizzy";
import { awardXP, XP_RULES } from "@/lib/progression/xp";
import { checkAndAwardAchievements } from "@/lib/progression/achievements";
import { useApp } from "@/lib/store/useApp";
import { toast } from "sonner";

export default function Play() {
  const params = useParams<{ sessionId: string }>();
  const router = useRouter();
  const { activeProfileId } = useApp();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timer, setTimer] = useState<any>(null);
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    (async () => {
      const q = await db.quizzes.get(params.sessionId);
      if (!q) return;
      setQuiz(q);
      const qs = await db.questions.bulkGet(q.questionIds);
      setQuestions(qs.filter((x): x is Question => !!x));
    })();
  }, [params.sessionId]);

  const current = questions[idx];

  useEffect(() => {
    if (!current) return;
    const t = createTimer(current.timeLimit * 1000);
    setTimer(t);
    setShowFeedback(false);
    const int = setInterval(() => {
      const r = remainingMs(t);
      setRemaining(r);
      if (r <= 0) { clearInterval(int); submitAnswer(null); }
    }, 200);
    return () => clearInterval(int);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  async function submitAnswer(optId: string | null) {
    if (showFeedback || !current || !timer) return;
    let correctness = 0;
    if (current.type === "single-choice") correctness = optId === current.content.correctOptionId ? 1 : 0;
    else if (current.type === "true-false") correctness = (optId === "true") === current.content.correct ? 1 : 0;
    else if (current.type === "numeric") correctness = Number(optId) === current.content.correct ? 1 : 0;
    else if (current.type === "short-text") {
      const accepted: string[] = current.content.acceptedAnswers || [];
      correctness = accepted.some(a => a.toLowerCase().trim() === (optId || "").toLowerCase().trim()) ? 1 : 0;
    }
    const ratio = remainingMs(timer) / (current.timeLimit * 1000);
    const out = computeScore({ maxBasePoints: current.points, correctness, maxSpeedBonus: 200, remainingTimeRatio: ratio, speedBonusEnabled: true });
    const newScore = score + out.total;
    const newCorrect = correctCount + (correctness === 1 ? 1 : 0);
    setScore(newScore); setCorrectCount(newCorrect);
    setIsCorrect(correctness === 1); setShowFeedback(true);

    if (correctness === 1) await awardXP(activeProfileId, XP_RULES.correctAnswer, "correct-answer", `correct-${params.sessionId}-${idx}`);

    setTimeout(async () => {
      if (idx + 1 >= questions.length) {
        const accuracy = Math.round((newCorrect / questions.length) * 100);
        await awardXP(activeProfileId, XP_RULES.completedQuiz, "completed-quiz", `complete-${params.sessionId}`);
        await awardXP(activeProfileId, XP_RULES.firstInCategory, `category:${quiz?.categoryId}`, `cat-${quiz?.categoryId}`);
        const earned = await checkAndAwardAchievements({ profileId: activeProfileId, eventType: "quiz-completed", payload: { accuracy, quizId: params.sessionId } });
        earned.forEach(id => toast.success(`🏅 Yutuq: ${id}`));
        router.push(`/play/${params.sessionId}/results?score=${newScore}&accuracy=${accuracy}&correct=${newCorrect}&total=${questions.length}`);
      } else setIdx(i => i + 1);
    }, 1500);
  }

  if (!current) return <div className="p-10 text-center">Yuklanmoqda...</div>;

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950 p-3 sm:p-6 flex flex-col">
      <header className="flex justify-between items-center max-w-4xl mx-auto w-full mb-3 sm:mb-6 text-sm sm:text-base">
        <div className="font-bold">{idx + 1}/{questions.length}</div>
        <div className="font-mono-score text-base sm:text-lg font-black">⏱ {(remaining / 1000).toFixed(1)}s</div>
        <div className="font-mono-score text-base sm:text-lg font-black text-arena-purple">🏆 {score}</div>
      </header>
      <div className="w-full max-w-4xl mx-auto h-2 bg-violet-200 dark:bg-violet-900 rounded-full mb-4 sm:mb-6 overflow-hidden">
        <div className="h-full bg-arena-purple transition-all" style={{ width: `${(idx / questions.length) * 100}%` }}/>
      </div>

      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="bg-white dark:bg-white/5 rounded-3xl p-5 sm:p-8 mb-4 sm:mb-6 shadow-xl">
          <div className="flex justify-center mb-3 sm:mb-4">
            {showFeedback && <Quizzy mood={isCorrect ? "correct" : "wrong"} size={60}/>}
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-center leading-snug">{current.content.text || current.content.statement}</h2>
        </div>

        {current.type === "single-choice" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {current.content.options.map((o: any, i: number) => (
              <button key={o.id} disabled={showFeedback} onClick={() => submitAnswer(o.id)}
                className={`tile-${i+1} text-white font-bold py-5 sm:py-6 px-4 rounded-2xl text-base sm:text-lg hover:scale-105 transition disabled:opacity-60`}>
                {o.text}
              </button>
            ))}
          </div>
        )}

        {current.type === "true-false" && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button disabled={showFeedback} onClick={() => submitAnswer("true")} className="tile-4 text-white font-bold py-6 rounded-2xl text-base sm:text-lg">✓ To'g'ri</button>
            <button disabled={showFeedback} onClick={() => submitAnswer("false")} className="tile-1 text-white font-bold py-6 rounded-2xl text-base sm:text-lg">✗ Noto'g'ri</button>
          </div>
        )}

        {current.type === "numeric" && <TextInput onSubmit={submitAnswer} disabled={showFeedback} type="number"/>}
        {current.type === "short-text" && <TextInput onSubmit={submitAnswer} disabled={showFeedback} type="text"/>}

        {showFeedback && (
          <div className={`mt-4 sm:mt-6 p-3 sm:p-4 rounded-2xl text-center font-bold text-sm sm:text-base ${isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
            {isCorrect ? "🎉 To'g'ri! +10 XP" : "❌ Xato"}
            {current.explanation && <div className="mt-2 text-xs sm:text-sm font-normal">{current.explanation}</div>}
          </div>
        )}
      </div>
    </main>
  );
}

function TextInput({ onSubmit, disabled, type }: { onSubmit: (v: string) => void; disabled: boolean; type: string }) {
  const [v, setV] = useState("");
  return (
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
      <input type={type} value={v} onChange={e => setV(e.target.value)} disabled={disabled}
        className="flex-1 px-4 py-3 sm:py-4 rounded-2xl text-base sm:text-lg bg-white dark:bg-white/10 border-2 border-violet-200 dark:border-violet-800"/>
      <Button onClick={() => onSubmit(v)} disabled={disabled || !v}>Yuborish</Button>
    </div>
  );
}
