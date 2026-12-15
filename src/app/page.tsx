"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Quizzy } from "@/components/mascot/Quizzy";
import { useMessages } from "@/lib/i18n/useMessages";
import { useApp } from "@/lib/store/useApp";

const SAMPLE_Q = {
  text: "Qaysi sayyora eng ko'p yo'ldoshga ega?",
  options: [
    { id: "a", text: "Yupiter", correct: false },
    { id: "b", text: "Saturn", correct: true },
    { id: "c", text: "Mars", correct: false },
    { id: "d", text: "Yer", correct: false },
  ],
};

export default function Home() {
  const t = useMessages();
  const { setLanguage, language } = useApp();
  const [picked, setPicked] = useState<string | null>(null);
  const correct = picked === "b";

  return (
    <main className="min-h-screen bg-gradient-to-br from-arena-lavender via-violet-100 to-purple-200 dark:from-arena-midnight dark:via-violet-950 dark:to-purple-950">
      <nav className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black text-arena-purple">Quiz</span>
          <span className="text-2xl font-black text-arena-orange">Bot</span>
        </div>
        <div className="flex items-center gap-2">
          {(["uz", "ru", "en"] as const).map(l => (
            <button key={l} onClick={() => setLanguage(l)}
              className={`px-3 py-1 rounded-lg text-sm font-bold ${language === l ? "bg-arena-purple text-white" : "bg-white/60"}`}>
              {l.toUpperCase()}
            </button>
          ))}
          <Link href="/arena"><Button size="sm">Kirish</Button></Link>
        </div>
      </nav>

      <section className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto px-6 py-12">
        <div>
          <h1 className="text-5xl md:text-6xl font-black leading-tight mb-4 text-arena-midnight dark:text-white">
            {t.landing.headline}
          </h1>
          <p className="text-lg text-violet-700 dark:text-violet-300 mb-6">{t.slogan}</p>
          <div className="flex gap-3">
            <Link href="/onboarding"><Button size="lg">Boshlash</Button></Link>
            <Link href="/discover"><Button size="lg" variant="secondary">Kashf qilish</Button></Link>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-white/5 backdrop-blur rounded-3xl p-6 shadow-xl border border-white/40">
          <div className="flex justify-center mb-4">
            <Quizzy mood={picked ? (correct ? "correct" : "wrong") : "thinking"} size={90}/>
          </div>
          <p className="font-bold text-lg mb-4 text-arena-midnight dark:text-white">{SAMPLE_Q.text}</p>
          <div className="grid grid-cols-2 gap-3">
            {SAMPLE_Q.options.map((o, i) => {
              const isPicked = picked === o.id;
              const base = ["tile-1","tile-2","tile-3","tile-4"][i];
              const ring = isPicked ? (o.correct ? "ring-4 ring-green-400" : "ring-4 ring-red-400") : "";
              return (
                <button key={o.id} onClick={() => setPicked(o.id)} disabled={picked !== null}
                  className={`${base} ${ring} text-white font-bold py-4 rounded-2xl transition-all hover:scale-105 disabled:cursor-not-allowed`}>
                  {o.text}
                </button>
              );
            })}
          </div>
          {picked && (
            <p className={`mt-4 text-center font-bold ${correct ? "text-green-600" : "text-red-600"}`}>
              {correct ? "🎉 To'g'ri!" : "❌ Xato — to'g'ri javob: Saturn"}
            </p>
          )}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-black text-center mb-10">12 xil savol turi</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            ["🔘","Single Choice"],["☑️","Multiple Select"],["⚖️","True / False"],["✍️","Short Answer"],
            ["🧩","Fill in Blank"],["🔗","Matching"],["📊","Ordering"],["🔢","Numeric"],
            ["🎯","Image Hotspot"],["🖼️","Image Choice"],["🔊","Audio"],["📝","Open-ended"],
          ].map(([i,n]) => (
            <div key={n} className="bg-white/70 dark:bg-white/5 rounded-2xl p-5 text-center border border-white/30">
              <div className="text-4xl mb-2">{i}</div>
              <div className="font-bold text-sm">{n}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
