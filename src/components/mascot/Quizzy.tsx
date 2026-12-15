"use client";
interface Props { mood?: "welcome" | "thinking" | "correct" | "wrong" | "finish"; size?: number; }

export function Quizzy({ mood = "welcome", size = 120 }: Props) {
  const mouth = {
    welcome: "M 40 78 Q 50 88 60 78",
    thinking: "M 44 82 L 56 82",
    correct: "M 38 76 Q 50 92 62 76",
    wrong: "M 42 82 Q 50 78 58 82",
    finish: "M 36 74 Q 50 94 64 74",
  }[mood];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`Quizzy ${mood}`}>
      <line x1="50" y1="8" x2="50" y2="20" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="50" cy="6" r="4" fill="#FFD166" stroke="#6D28D9" strokeWidth="2"/>
      <rect x="20" y="20" width="60" height="52" rx="14" fill="#F7F5FF" stroke="#6D28D9" strokeWidth="3"/>
      <rect x="26" y="30" width="48" height="20" rx="8" fill="#151126"/>
      <circle cx="38" cy="40" r="3" fill="#2DD4BF"/>
      <circle cx="62" cy="40" r="3" fill="#2DD4BF"/>
      <path d={mouth} stroke="#6D28D9" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <rect x="30" y="74" width="40" height="18" rx="8" fill="#6D28D9"/>
      <circle cx="18" cy="46" r="4" fill="#FFD166" stroke="#6D28D9" strokeWidth="2"/>
      <circle cx="82" cy="46" r="4" fill="#FFD166" stroke="#6D28D9" strokeWidth="2"/>
    </svg>
  );
}
