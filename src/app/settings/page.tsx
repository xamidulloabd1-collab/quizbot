"use client";
import { useApp } from "@/lib/store/useApp";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

export default function Settings() {
  const { language, setLanguage, soundEnabled, toggleSound, reducedMotion, toggleReducedMotion } = useApp();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-black mb-8">⚙ Sozlamalar</h1>

        <Section title="Til">
          <div className="flex gap-2">
            {(["uz","ru","en"] as const).map(l => (
              <button key={l} onClick={() => setLanguage(l)}
                className={`px-4 py-2 rounded-xl font-bold ${language === l ? "bg-arena-purple text-white" : "bg-violet-100 dark:bg-violet-900"}`}>
                {l === "uz" ? "O'zbek" : l === "ru" ? "Русский" : "English"}
              </button>
            ))}
          </div>
        </Section>

        {mounted && (
          <Section title="Mavzu">
            <div className="flex gap-2">
              {(["light","dark","system"] as const).map(t => (
                <button key={t} onClick={() => setTheme(t)}
                  className={`px-4 py-2 rounded-xl font-bold ${theme === t ? "bg-arena-purple text-white" : "bg-violet-100 dark:bg-violet-900"}`}>
                  {t === "light" ? "☀ Yorug'" : t === "dark" ? "🌙 Qorong'i" : "🖥 Tizim"}
                </button>
              ))}
            </div>
          </Section>
        )}

        <Section title="Ovoz">
          <Button variant={soundEnabled ? "primary" : "secondary"} onClick={toggleSound}>
            {soundEnabled ? "🔊 Yoqilgan" : "🔇 O'chirilgan"}
          </Button>
        </Section>

        <Section title="Animatsiya">
          <Button variant={reducedMotion ? "secondary" : "primary"} onClick={toggleReducedMotion}>
            {reducedMotion ? "Kam harakat" : "To'liq animatsiya"}
          </Button>
        </Section>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4">
      <h2 className="font-black mb-3">{title}</h2>
      {children}
    </div>
  );
}
