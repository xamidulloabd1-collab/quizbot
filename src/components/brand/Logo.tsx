"use client";

interface Props { size?: number; variant?: "full" | "compact" | "mono"; className?: string; }

export function QuizBotLogo({ size = 36, variant = "full", className = "" }: Props) {
  const purple = variant === "mono" ? "currentColor" : "#6D28D9";
  const orange = variant === "mono" ? "currentColor" : "#FF6B35";
  const gold   = variant === "mono" ? "currentColor" : "#FFD166";

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-label="QuizBot logo">
        {/* Speech-bubble arena */}
        <path d="M8 12 Q8 4 16 4 H48 Q56 4 56 12 V40 Q56 48 48 48 H34 L24 58 V48 H16 Q8 48 8 40 Z"
              fill={purple} stroke={purple} strokeWidth="2" strokeLinejoin="round"/>
        {/* Inner glow */}
        <path d="M14 14 Q14 10 18 10 H46 Q50 10 50 14 V38 Q50 42 46 42 H32 L24 50 V42 H18 Q14 42 14 38 Z"
              fill="none" stroke={gold} strokeWidth="1.5" opacity="0.6"/>
        {/* Question mark */}
        <path d="M24 20 Q24 14 32 14 Q40 14 40 20 Q40 24 36 26 Q34 27 34 30 V32"
              fill="none" stroke="#F7F5FF" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="34" cy="38" r="2.5" fill={orange}/>
        {/* Lightning */}
        <path d="M46 20 L42 28 L47 28 L43 36" fill="none" stroke={gold} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>

      {variant !== "compact" && (
        <div className="flex items-baseline font-black leading-none" style={{ fontSize: size * 0.55 }}>
          <span style={{ color: purple }}>Quiz</span>
          <span style={{ color: orange }}>Bot</span>
        </div>
      )}
    </div>
  );
}
