"use client";
import { useState } from "react";
import { db } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

export default function Backup() {
  const [busy, setBusy] = useState(false);

  async function exportAll() {
    setBusy(true);
    try {
      const data: any = {};
      for (const t of db.tables) {
        data[t.name] = await t.toArray();
      }
      const blob = new Blob([JSON.stringify({ version: 1, exportedAt: Date.now(), data }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `quizbot-backup-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Backup yuklab olindi");
    } finally { setBusy(false); }
  }

  async function importAll(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setBusy(true);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed.data) throw new Error("Noto'g'ri format");
      for (const [name, rows] of Object.entries(parsed.data)) {
        const table = db.tables.find(t => t.name === name);
        if (table && Array.isArray(rows)) await table.bulkPut(rows as any[]);
      }
      toast.success("Backup tiklandi");
    } catch (err: any) { toast.error("Xato: " + err.message); }
    finally { setBusy(false); }
  }

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-black mb-6">💾 Backup va Restore</h1>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4">
          <h2 className="font-black mb-3">Eksport</h2>
          <p className="text-sm text-violet-600 dark:text-violet-300 mb-4">Barcha ma'lumotlarni JSON faylga yuklab oling.</p>
          <Button onClick={exportAll} disabled={busy} className="w-full">⬇ Backup yuklab olish</Button>
        </div>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6">
          <h2 className="font-black mb-3">Import</h2>
          <p className="text-sm text-violet-600 dark:text-violet-300 mb-4">Backup faylni tanlang va tiklang.</p>
          <input type="file" accept=".json" onChange={importAll} disabled={busy}
            className="w-full p-3 rounded-xl border-2 border-dashed border-violet-300 dark:border-violet-700 bg-transparent"/>
        </div>
      </div>
    </main>
  );
}
