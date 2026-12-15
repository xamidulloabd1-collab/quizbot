export interface TimerState {
  startedAt: number; deadline: number; pausedAt?: number;
  pausedAccumMs: number; durationMs: number;
}
export function createTimer(durationMs: number, now = Date.now()): TimerState {
  return { startedAt: now, deadline: now + durationMs, pausedAccumMs: 0, durationMs };
}
export function remainingMs(t: TimerState, now = Date.now()): number {
  if (t.pausedAt) return Math.max(0, t.deadline - t.pausedAt);
  return Math.max(0, t.deadline - now);
}
export function pauseTimer(t: TimerState, now = Date.now()): TimerState {
  return t.pausedAt ? t : { ...t, pausedAt: now };
}
export function resumeTimer(t: TimerState, now = Date.now()): TimerState {
  if (!t.pausedAt) return t;
  const p = now - t.pausedAt;
  return { ...t, deadline: t.deadline + p, pausedAt: undefined, pausedAccumMs: t.pausedAccumMs + p };
}
