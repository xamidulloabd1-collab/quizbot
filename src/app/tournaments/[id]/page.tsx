"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db, Tournament } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import { generateSingleElimination, generateRoundRobin, advanceWinner, Match } from "@/lib/tournaments/bracket";
import { toast } from "sonner";

export default function TournamentDetail() {
  const params = useParams<{ id: string }>();
  const [tour, setTour] = useState<Tournament | null>(null);
  const [participants, setParticipants] = useState<string[]>(["Alice", "Bob", "Charlie", "Diana"]);
  const [newP, setNewP] = useState("");

  useEffect(() => { db.tournaments.get(params.id).then(t => setTour(t ?? null)); }, [params.id]);

  async function start() {
    if (!tour || participants.length < 2) { toast.error("Kamida 2 ishtirokchi kerak"); return; }
    const matches = tour.format === "elimination"
      ? generateSingleElimination(participants)
      : generateRoundRobin(participants);
    await db.tournaments.update(tour.id, {
      participantIds: participants, matches: matches as any, status: "in-progress"
    });
    setTour({ ...tour, participantIds: participants, matches: matches as any, status: "in-progress" });
    toast.success(`Bracket yaratildi: ${matches.length} o'yin`);
  }

  async function playMatch(matchId: string) {
    if (!tour) return;
    const match = (tour.matches as Match[]).find(m => m.id === matchId);
    if (!match || !match.participantA || !match.participantB) return;
    const winner = Math.random() < 0.5 ? match.participantA : match.participantB;
    const updated = advanceWinner(tour.matches as Match[], matchId, winner);
    await db.tournaments.update(tour.id, { matches: updated as any });
    setTour({ ...tour, matches: updated as any });
    toast.success(`${winner} g'olib!`);
  }

  if (!tour) return <div className="p-10">Yuklanmoqda...</div>;

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black mb-2">{tour.name}</h1>
        <p className="text-sm text-violet-600 dark:text-violet-300 mb-6">{tour.format} · {tour.status}</p>

        {tour.status === "draft" && (
          <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4">
            <h2 className="font-black mb-3">Ishtirokchilar</h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {participants.map(p => (
                <span key={p} className="px-3 py-1 bg-violet-100 dark:bg-violet-900 rounded-lg">{p}</span>
              ))}
            </div>
            <div className="flex gap-2 mb-3">
              <input value={newP} onChange={e => setNewP(e.target.value)} placeholder="Ism"
                className="flex-1 px-4 py-2 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
              <Button onClick={() => { if (newP.trim()) { setParticipants([...participants, newP.trim()]); setNewP(""); } }}>+ Qo'shish</Button>
            </div>
            <Button onClick={start} className="w-full" variant="gold">🏁 Boshlash</Button>
          </div>
        )}

        {tour.status === "in-progress" && (
          <div className="space-y-4">
            {groupByRound(tour.matches as Match[]).map(([round, ms]) => (
              <div key={round} className="bg-white dark:bg-white/5 rounded-2xl p-6">
                <h2 className="font-black mb-3">Bosqich {round + 1}</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {ms.map(m => (
                    <div key={m.id} className="p-4 bg-violet-100 dark:bg-violet-900/30 rounded-xl">
                      <div className="flex justify-between items-center">
                        <span className={m.winner === m.participantA ? "font-black text-green-600" : ""}>{m.participantA || "—"}</span>
                        <span className="text-xs">vs</span>
                        <span className={m.winner === m.participantB ? "font-black text-green-600" : ""}>{m.participantB || "—"}</span>
                      </div>
                      {m.status !== "completed" && m.participantA && m.participantB && (
                        <Button size="sm" onClick={() => playMatch(m.id)} className="w-full mt-2">▶ O'ynash</Button>
                      )}
                      {m.status === "completed" && <p className="text-xs mt-2 text-center">✓ G'olib: {m.winner}</p>}
                      {m.status === "bye" && <p className="text-xs mt-2 text-center">Avtomatik o'tish</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function groupByRound(matches: Match[]): [number, Match[]][] {
  const map = new Map<number, Match[]>();
  matches.forEach(m => {
    if (!map.has(m.round)) map.set(m.round, []);
    map.get(m.round)!.push(m);
  });
  return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
}
