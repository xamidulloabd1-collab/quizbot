import { describe, it, expect } from "vitest";
import { createTimer, remainingMs, pauseTimer, resumeTimer } from "@/lib/runtime/timer";

describe("Timer", () => {
  it("starts at duration", () => {
    const t = createTimer(30000, 1000);
    expect(remainingMs(t, 1000)).toBe(30000);
  });
  it("counts down", () => {
    const t = createTimer(30000, 1000);
    expect(remainingMs(t, 13000)).toBe(18000);
  });
  it("stops at 0", () => {
    const t = createTimer(30000, 1000);
    expect(remainingMs(t, 999999)).toBe(0);
  });
  it("pauses and resumes correctly", () => {
    let t = createTimer(30000, 1000);
    t = pauseTimer(t, 5000);
    expect(remainingMs(t, 15000)).toBe(26000); // 30 - 4 = 26
    t = resumeTimer(t, 20000);
    expect(remainingMs(t, 21000)).toBe(25000); // extra 15s pause
  });
});
