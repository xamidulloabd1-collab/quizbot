import { describe, it, expect } from "vitest";
import { generateSingleElimination, generateRoundRobin, advanceWinner } from "@/lib/tournaments/bracket";

describe("Single Elimination", () => {
  it("8 participants = 7 matches", () => {
    const m = generateSingleElimination(["A","B","C","D","E","F","G","H"]);
    expect(m.length).toBe(7);
  });
  it("6 participants = 8-slot with 2 byes", () => {
    const m = generateSingleElimination(["A","B","C","D","E","F"]);
    expect(m.length).toBe(7);
    const byes = m.filter(x => x.status === "bye");
    expect(byes.length).toBe(2);
  });
  it("advance winner moves to next round", () => {
    let m = generateSingleElimination(["A","B","C","D"]);
    m = advanceWinner(m, "m-0-0", "A");
    const final = m.find(x => x.round === 1 && x.id === "m-1-0");
    expect(final?.participantA).toBe("A");
  });
});

describe("Round Robin", () => {
  it("5 participants = 10 matches", () => {
    const m = generateRoundRobin(["A","B","C","D","E"]);
    expect(m.length).toBe(10);
  });
  it("4 participants = 6 matches", () => {
    const m = generateRoundRobin(["A","B","C","D"]);
    expect(m.length).toBe(6);
  });
});
