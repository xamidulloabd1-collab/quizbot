"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { BotConfig, loadBotConfig } from "@/lib/bot/config";

interface Msg { role: "user" | "bot"; text: string; }

export default function BotSimulatorClient() {
  const [cfg, setCfg] = useState<BotConfig | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const c = loadBotConfig();
    setCfg(c);
    setMsgs([{ role: "bot", text: c.welcomeMessage }]);
  }, []);

  function send(text: string) {
    if (!text.trim() || !cfg) return;
    const userMsg: Msg = { role: "user", text };
    let botText = "Tushunmadim. /help yozing.";
    const key = text.split(" ")[0];
    if (key === "/start") botText = `Xush kelibsiz! ${cfg.name}`;
    else if (key === "/quiz") botText = "Arenaga o'ting: /arena";
    else if (key === "/categories") botText = "Matematika, Ingliz tili, Tarix, Geografiya, Fan, IT.";
    else if (key === "/random") botText = "Tasodifiy savol: Tinch okeani eng katta.";
    else if (key === "/score") botText = "Bal: 0.";
    else if (key === "/achievements") botText = "0 ta yutuq.";
    else if (key === "/help") botText = cfg.helpText;
    setMsgs(m => [...m, userMsg, { role: "bot", text: botText }]);
    setInput("");
  }

  if (!cfg) return <div className="p-10">Yuklanmoqda...</div>;

  return (
    <main className="min-h-screen p-3 sm:p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-2">🤖 {cfg.name}</h1>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-3 h-[400px] overflow-y-auto mb-3 space-y-2">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] px-3 py-2 rounded-2xl ${m.role === "user" ? "bg-arena-purple text-white" : "bg-violet-100 dark:bg-violet-900"}`}>{m.text}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {cfg.menuItems.map(m => (
            <button key={m.command} onClick={() => send(m.command)}
              className="px-3 py-1.5 bg-white dark:bg-white/10 rounded-lg text-sm font-bold">{m.label}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send(input)}
            className="flex-1 px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-white dark:bg-white/10"/>
          <Button onClick={() => send(input)}>Yuborish</Button>
        </div>
      </div>
    </main>
  );
}
