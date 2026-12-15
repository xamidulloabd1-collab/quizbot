export interface Match {
  id: string;
  round: number;
  index: number;
  participantA: string | null;
  participantB: string | null;
  winner: string | null;
  scoreA: number;
  scoreB: number;
  status: "pending" | "ready" | "completed" | "bye";
}

export function generateSingleElimination(participants: string[]): Match[] {
  const n = participants.length;
  if (n < 2) return [];
  let size = 1;
  while (size < n) size *= 2;
  const byes = size - n;

  // Bye'larni juftliklarga taqsimlash: har bir juftlikda 1 ta bye bo'lsin
  // Masalan 6 ishtirokchi, 8 slot, 2 bye:
  //   [A, BYE], [B, C], [D, E], [F, BYE]
  const padded: (string | null)[] = [];
  let pi = 0;
  const pairCount = size / 2;
  const byePairs = new Set<number>();
  // Bye juftliklarini boshidan boshlab belgilaymiz
  for (let i = 0; i < byes; i++) byePairs.add(i);

  for (let p = 0; p < pairCount; p++) {
    if (byePairs.has(p)) {
      padded.push(participants[pi++] ?? null);
      padded.push(null);
    } else {
      padded.push(participants[pi++] ?? null);
      padded.push(participants[pi++] ?? null);
    }
  }

  const matches: Match[] = [];
  const totalRounds = Math.log2(size);
  let matchIndex = 0;

  for (let r = 0; r < totalRounds; r++) {
    const roundMatches = size / Math.pow(2, r + 1);
    for (let i = 0; i < roundMatches; i++) {
      let a: string | null = null;
      let b: string | null = null;
      if (r === 0) {
        a = padded[i * 2];
        b = padded[i * 2 + 1];
      }
      const isBye = r === 0 && (a === null || b === null);
      matches.push({
        id: `m-${r}-${i}`,
        round: r,
        index: matchIndex++,
        participantA: a,
        participantB: b,
        winner: isBye ? (a ?? b) : null,
        scoreA: 0,
        scoreB: 0,
        status: isBye ? "bye" : "pending",
      });
    }
  }
  return matches;
}

export function advanceWinner(matches: Match[], matchId: string, winner: string): Match[] {
  const updated = matches.map(m =>
    m.id === matchId ? { ...m, winner, status: "completed" as const } : m
  );
  const match = updated.find(m => m.id === matchId);
  if (!match) return updated;

  const nextRound = match.round + 1;
  // Match index global emas, round ichida: m-{round}-{i}
  const roundMatchIndex = parseInt(match.id.split("-")[2], 10);
  const nextMatchIndex = Math.floor(roundMatchIndex / 2);
  const nextMatchId = `m-${nextRound}-${nextMatchIndex}`;
  const nextMatch = updated.find(m => m.id === nextMatchId);

  if (nextMatch) {
    if (roundMatchIndex % 2 === 0) {
      nextMatch.participantA = winner;
    } else {
      nextMatch.participantB = winner;
    }
    if (nextMatch.participantA && nextMatch.participantB) {
      nextMatch.status = "ready";
    }
  }
  return updated;
}

export function generateRoundRobin(participants: string[]): Match[] {
  const n = participants.length;
  if (n < 2) return [];
  const list = [...participants];
  if (n % 2 === 1) list.push("BYE");
  const rounds = list.length - 1;
  const matches: Match[] = [];

  for (let r = 0; r < rounds; r++) {
    for (let i = 0; i < list.length / 2; i++) {
      const a = list[i];
      const b = list[list.length - 1 - i];
      if (a !== "BYE" && b !== "BYE") {
        matches.push({
          id: `rr-${r}-${i}`,
          round: r,
          index: matches.length,
          participantA: a,
          participantB: b,
          winner: null,
          scoreA: 0,
          scoreB: 0,
          status: "ready",
        });
      }
    }
    // Rotatsiya: 0-elementni ushlab, qolganini o'ngga suramiz
    list.splice(1, 0, list.pop()!);
  }
  return matches;
}
