import { describe, it, expect } from "vitest";
import { computeScore, multipleSelectCorrectness } from "@/lib/scoring/engine";

describe("Scoring Engine", () => {
  it("returns 1000 for perfect no speed bonus", () => {
    const r = computeScore({ maxBasePoints: 1000, correctness: 1, maxSpeedBonus: 200, remainingTimeRatio: 0.5, speedBonusEnabled: false });
    expect(r.base).toBe(1000);
    expect(r.speedBonus).toBe(0);
    expect(r.total).toBe(1000);
  });

  it("returns 500 for half correctness", () => {
    const r = computeScore({ maxBasePoints: 1000, correctness: 0.5, maxSpeedBonus: 200, remainingTimeRatio: 0.5, speedBonusEnabled: false });
    expect(r.base).toBe(500);
  });

  it("awards speed bonus only for full correctness", () => {
    const r = computeScore({ maxBasePoints: 1000, correctness: 1, maxSpeedBonus: 200, remainingTimeRatio: 0.5, speedBonusEnabled: true });
    expect(r.speedBonus).toBe(100);
    expect(r.total).toBe(1100);
  });

  it("returns 0 for incorrect", () => {
    const r = computeScore({ maxBasePoints: 1000, correctness: 0, maxSpeedBonus: 200, remainingTimeRatio: 0.5, speedBonusEnabled: true });
    expect(r.total).toBe(0);
  });
});

describe("Multiple Select correctness", () => {
  const A = "a", C = "c";
  it("exact match: full points", () => {
    expect(multipleSelectCorrectness([A, C], [A, C], false)).toBe(1);
  });
  it("exact match: partial selection = 0", () => {
    expect(multipleSelectCorrectness([A], [A, C], false)).toBe(0);
  });
  it("exact match: extra selection = 0", () => {
    expect(multipleSelectCorrectness([A, C, "d"], [A, C], false)).toBe(0);
  });
  it("partial credit: 1 of 2 = 0.5", () => {
    expect(multipleSelectCorrectness([A], [A, C], true)).toBeCloseTo(0.5, 1);
  });
});
