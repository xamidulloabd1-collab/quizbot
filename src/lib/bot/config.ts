export interface BotConfig {
  name: string;
  welcomeMessage: string;
  menuItems: { label: string; command: string }[];
  helpText: string;
  resultSummary: string;
}

export const DEFAULT_BOT_CONFIG: BotConfig = {
  name: "Qubi",
  welcomeMessage: "Salom! Men Qubi — QuizBot yordamchisi. Buyruq tanlang yoki yozing.",
  menuItems: [
    { label: "🎯 Testni boshlash", command: "/quiz" },
    { label: "📚 Kategoriyalar", command: "/categories" },
    { label: "🎲 Tasodifiy savol", command: "/random" },
    { label: "🏆 Natijalarim", command: "/score" },
    { label: "🏅 Yutuqlarim", command: "/achievements" },
    { label: "❓ Yordam", command: "/help" },
  ],
  helpText: "Buyruqlar: /start /quiz /categories /random /score /achievements /help",
  resultSummary: "Test yakunlandi! Ball: {score}, Aniqlik: {accuracy}%",
};

export function loadBotConfig(): BotConfig {
  if (typeof window === "undefined") return DEFAULT_BOT_CONFIG;
  try {
    const raw = localStorage.getItem("quizbot-bot-config");
    if (raw) return { ...DEFAULT_BOT_CONFIG, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_BOT_CONFIG;
}

export function saveBotConfig(cfg: BotConfig) {
  if (typeof window === "undefined") return;
  localStorage.setItem("quizbot-bot-config", JSON.stringify(cfg));
}
