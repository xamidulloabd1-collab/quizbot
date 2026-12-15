"use client";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Quizzy } from "@/components/mascot/Quizzy";
import { db } from "@/lib/db/schema";
import { useApp } from "@/lib/store/useApp";
import { toast } from "sonner";

export default function Results() {
  const sp = useSearchParams();
  const router = useRouter();
  const { activeProfileId } = useApp();
  const score = Number(sp.get("score") || 0);
  const accuracy = Number(sp.get("accuracy") || 0);
  const correct = Number(sp.get("correct") || 0);
  const total = Number(sp.get("total") || 0);

  async function generateCert() {
    if (accuracy < 70) { toast.error("Sertifikat uchun 70%+ kerak"); return; }
    const id = "cert-" + Date.now();
    await db.certificates.add({
      id, profileId: activeProfileId,
      sessionId: sp.get("sessionId") || "s",
      quizTitle: "QuizBot Testi",
      score, accuracy,
      template: "champion", issuedAt: Date.now()
    });
    toast.success("Sertifikat yaratildi! 🎉");
    router.push("/certificates");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="bg-white dark:bg-white/5 rounded-3xl p-10 max-w-md w-full text-center shadow-2xl">
        <div className="flex justify-center mb-4"><Quizzy mood={accuracy >= 70 ? "finish" : "thinking"} size={110}/></div>
        <h1 className="text-3xl font-black mb-2">{accuracy >= 70 ? "Ajoyib!" : "Yaxshi harakat!"}</h1>
        <p className="text-violet-600 dark:text-violet-300 mb-6">{correct} / {total} to'g'ri</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-arena-gold/20 rounded-2xl p-4">
            <div className="text-xs">Ball</div>
            <div className="text-3xl font-black font-mono-score text-arena-purple">{score}</div>
          </div>
          <div className="bg-arena-mint/20 rounded-2xl p-4">
            <div className="text-xs">Aniqlik</div>
            <div className="text-3xl font-black font-mono-score text-arena-purple">{accuracy}%</div>
          </div>
        </div>

        {accuracy >= 70 && (
          <Button onClick={generateCert} variant="gold" className="w-full mb-3">📜 Sertifikat olish</Button>
        )}

        <div className="flex gap-3">
          <Link href="/arena" className="flex-1"><Button variant="secondary" className="w-full">Arenaga</Button></Link>
          <Link href="/arena" className="flex-1"><Button className="w-full">Yana</Button></Link>
        </div>
      </div>
    </main>
  );
}
