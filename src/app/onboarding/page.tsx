"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Quizzy } from "@/components/mascot/Quizzy";
import { useApp } from "@/lib/store/useApp";
import { db } from "@/lib/db/schema";
import { seedIfEmpty } from "@/lib/db/seed";

const AVATARS = ["robot-1","robot-2","robot-3","robot-4","star","moon","rocket","cat","owl","fox","panda","tiger","lion","bear","penguin","dolphin"];
const AVATAR_EMOJI: Record<string,string> = {
  "robot-1":"🤖","robot-2":"🦾","robot-3":"🤖","robot-4":"⚙️","star":"⭐","moon":"🌙",
  "rocket":"🚀","cat":"🐱","owl":"🦉","fox":"🦊","panda":"🐼","tiger":"🐯",
  "lion":"🦁","bear":"🐻","penguin":"🐧","dolphin":"🐬"
};

export default function Onboarding() {
  const r = useRouter();
  const { setLanguage, setProfile, completeOnboarding, language } = useApp();
  const [step, setStep] = useState(0);
  const [nick, setNick] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);

  async function finish() {
    await seedIfEmpty();
    const id = "me";
    const exists = await db.profiles.get(id);
    if (exists) {
      await db.profiles.update(id, { nickname: nick || "Mehmon", avatar, language });
    } else {
      await db.profiles.add({ id, nickname: nick || "Mehmon", avatar, language, interests: [], createdAt: Date.now(), archived: false });
    }
    setProfile(id);
    completeOnboarding();
    r.push("/arena");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="bg-white dark:bg-white/5 rounded-3xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-center mb-4"><Quizzy mood="welcome" size={100}/></div>

        {step === 0 && (
          <>
            <h1 className="text-2xl font-black text-center mb-6">Tilni tanlang</h1>
            <div className="grid grid-cols-3 gap-3">
              {(["uz","ru","en"] as const).map(l => (
                <button key={l} onClick={() => { setLanguage(l); setStep(1); }}
                  className={`py-3 rounded-xl font-bold ${language === l ? "bg-arena-purple text-white" : "bg-violet-100 dark:bg-violet-900"}`}>
                  {l === "uz" ? "O'zbek" : l === "ru" ? "Русский" : "English"}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h1 className="text-2xl font-black text-center mb-4">Taxallus</h1>
            <input value={nick} onChange={e => setNick(e.target.value)}
              placeholder="Ismingiz yoki taxallus"
              className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent mb-4"/>
            <Button onClick={() => setStep(2)} className="w-full">Keyingi</Button>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-2xl font-black text-center mb-4">Avatar tanlang</h1>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {AVATARS.map(a => (
                <button key={a} onClick={() => setAvatar(a)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-2xl ${avatar === a ? "bg-arena-purple text-white ring-2 ring-arena-gold" : "bg-violet-100 dark:bg-violet-900"}`}>
                  {AVATAR_EMOJI[a]}
                </button>
              ))}
            </div>
            <Button onClick={finish} className="w-full" variant="gold">Boshlash 🚀</Button>
          </>
        )}
      </div>
    </main>
  );
}
