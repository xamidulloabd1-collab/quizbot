"use client";
import { useEffect, useState } from "react";
import { db, Certificate, Profile } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import { TEMPLATES, TemplateId, generateCertificate } from "@/lib/certificates/templates";
import { useApp } from "@/lib/store/useApp";
import { toast } from "sonner";

export default function Certificates() {
  const { activeProfileId } = useApp();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [template, setTemplate] = useState<TemplateId>("champion");
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    db.certificates.toArray().then(setCerts);
    db.profiles.get(activeProfileId).then(p => setProfile(p ?? null));
  }, [activeProfileId]);

  function download(c: Certificate) {
    const doc = generateCertificate({
      recipient: profile?.nickname || "Participant",
      quizTitle: c.quizTitle,
      score: c.score,
      accuracy: c.accuracy,
      date: new Date(c.issuedAt).toLocaleDateString(),
      certId: c.id
    }, template);
    doc.save(`quizbot-cert-${c.id}.pdf`);
    toast.success("PDF yuklab olindi");
  }

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black mb-6">📜 Sertifikatlar</h1>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-6">
          <h2 className="font-black mb-3">Shablon tanlang</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {TEMPLATES.map(t => (
              <button key={t.id} onClick={() => setTemplate(t.id)}
                className={`p-4 rounded-xl border-2 font-bold text-left ${template === t.id ? "border-arena-purple bg-violet-50 dark:bg-violet-900/30" : "border-transparent bg-violet-100 dark:bg-violet-900/20"}`}>
                <div className="text-2xl mb-1">{t.icon}</div>
                <div className="text-sm">{t.name}</div>
              </button>
            ))}
          </div>
        </div>

        {certs.length === 0 ? (
          <div className="bg-white dark:bg-white/5 rounded-2xl p-10 text-center">
            <p className="text-violet-600 dark:text-violet-300">Hozircha sertifikatlar yo'q. Testni 70%+ bilan tugatib sertifikat oling!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {certs.map(c => (
              <div key={c.id} className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-lg">
                <h3 className="font-black mb-1">{c.quizTitle}</h3>
                <p className="text-sm text-violet-600 dark:text-violet-300 mb-3">
                  Ball: {c.score} · {c.accuracy}% · {new Date(c.issuedAt).toLocaleDateString()}
                </p>
                <Button onClick={() => download(c)} variant="gold" className="w-full">⬇ PDF yuklab olish</Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
