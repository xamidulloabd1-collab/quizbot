"use client";
import { useEffect, useState } from "react";
import { BotConfig, DEFAULT_BOT_CONFIG, loadBotConfig, saveBotConfig } from "@/lib/bot/config";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

export default function BotStudio() {
  const [cfg, setCfg] = useState<BotConfig>(DEFAULT_BOT_CONFIG);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCfg(loadBotConfig());
    setLoaded(true);
  }, []);

  function save() {
    saveBotConfig(cfg);
    toast.success("Bot sozlamalari saqlandi");
  }

  function reset() {
    setCfg(DEFAULT_BOT_CONFIG);
    saveBotConfig(DEFAULT_BOT_CONFIG);
    toast.success("Standart holatga qaytarildi");
  }

  if (!loaded) return <div className="p-10">Yuklanmoqda...</div>;

  return (
    <main className="min-h-screen p-3 sm:p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6">🤖 Bot Studio</h1>
        <p className="text-sm text-violet-600 dark:text-violet-300 mb-6">
          Qubi assistant xabarlarini sozlang. O'zgarishlar Bot Simulator'ga darhol ta'sir qiladi.
        </p>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <label className="block font-black mb-2">Bot nomi</label>
          <input value={cfg.name} onChange={e => setCfg({ ...cfg, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <label className="block font-black mb-2">Salomlashish xabari</label>
          <textarea value={cfg.welcomeMessage} onChange={e => setCfg({ ...cfg, welcomeMessage: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent min-h-[80px]"/>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <label className="block font-black mb-2">Menyu tugmalari</label>
          {cfg.menuItems.map((m, i) => (
            <div key={i} className="grid grid-cols-2 gap-2 mb-2">
              <input value={m.label} onChange={e => {
                const n = [...cfg.menuItems]; n[i] = { ...n[i], label: e.target.value }; setCfg({ ...cfg, menuItems: n });
              }} placeholder="Tugma nomi" className="px-3 py-2 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
              <input value={m.command} onChange={e => {
                const n = [...cfg.menuItems]; n[i] = { ...n[i], command: e.target.value }; setCfg({ ...cfg, menuItems: n });
              }} placeholder="/command" className="px-3 py-2 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <label className="block font-black mb-2">Yordam matni</label>
          <textarea value={cfg.helpText} onChange={e => setCfg({ ...cfg, helpText: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent min-h-[60px]"/>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <label className="block font-black mb-2">Natija xulosasi (o'zgaruvchilar: {'{score}'}, {'{accuracy}'})</label>
          <textarea value={cfg.resultSummary} onChange={e => setCfg({ ...cfg, resultSummary: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
        </div>

        <div className="flex gap-3">
          <Button onClick={save} variant="gold" className="flex-1">✓ Saqlash</Button>
          <Button onClick={reset} variant="secondary" className="flex-1">↺ Reset</Button>
        </div>
      </div>
    </main>
  );
}
