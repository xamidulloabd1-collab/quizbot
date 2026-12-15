"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

export default function Multiplayer() {
  const r = useRouter();
  const [participants, setParticipants] = useState<string[]>(["Siz"]);
  const [newP, setNewP] = useState("");
  const [quizId, setQuizId] = useState("quiz1");

  function addP() {
    if (!newP.trim()) return;
    setParticipants([...participants, newP.trim()]);
    setNewP("");
  }

  function addBot() {
    const bots = ["Quizzy", "Qubi", "Bot-A", "Bot-B"];
    setParticipants([...participants, bots[Math.floor(Math.random() * bots.length)]]);
  }

  function start() {
    if (participants.length < 2) { toast.error("Kamida 2 ishtirokchi"); return; }
    const roomId = "room-" + Date.now();
    toast.success(`Lobby yaratildi: ${roomId}`);
    r.push(`/multiplayer/lobby/${roomId}?quiz=${quizId}&p=${encodeURIComponent(participants.join(","))}`);
  }

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-black mb-6">👥 Multiplayer</h1>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4">
          <h2 className="font-black mb-3">Ishtirokchilar ({participants.length})</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            {participants.map((p, i) => (
              <span key={i} className="px-3 py-1 bg-violet-100 dark:bg-violet-900 rounded-lg">
                {p} {i === 0 && <span className="text-xs opacity-70">(host)</span>}
              </span>
            ))}
          </div>
          <div className="flex gap-2 mb-2">
            <input value={newP} onChange={e => setNewP(e.target.value)} placeholder="Yangi ishtirokchi"
              className="flex-1 px-4 py-2 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
            <Button onClick={addP}>+ Qo'shish</Button>
          </div>
          <Button onClick={addBot} variant="secondary" className="w-full">🤖 Bot qo'shish</Button>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4">
          <h2 className="font-black mb-3">Test tanlash</h2>
          <select value={quizId} onChange={e => setQuizId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent">
            <option value="quiz1">Umumiy bilimlar</option>
          </select>
        </div>

        <Button onClick={start} size="lg" variant="gold" className="w-full">🏁 Boshlash</Button>
      </div>
    </main>
  );
}
