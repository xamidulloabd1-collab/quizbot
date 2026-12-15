"use client";
import { useState } from "react";
import { db } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import Papa from "papaparse";
import { toast } from "sonner";

export default function ImportCenter() {
  const [preview, setPreview] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        setPreview(res.data as any[]);
        toast.success(`${res.data.length} qator yuklandi`);
      },
    });
  }

  async function importRows() {
    setBusy(true);
    try {
      for (const row of preview) {
        const id = "q-" + Math.random().toString(36).slice(2, 10);
        const type = row.type || "single-choice";
        const content = type === "single-choice" ? {
          text: row.text || row.question,
          options: [
            { id: "a", text: row.optionA }, { id: "b", text: row.optionB },
            { id: "c", text: row.optionC }, { id: "d", text: row.optionD },
          ].filter(o => o.text),
          correctOptionId: (row.correct || "a").toLowerCase(),
        } : { text: row.text || row.question, correct: row.correct || "" };
        await db.questions.add({
          id, type, content,
          explanation: row.explanation || "",
          categoryId: row.categoryId || "sci", difficulty: (row.difficulty || "easy") as any,
          tags: [], points: Number(row.points) || 1000,
          timeLimit: Number(row.timeLimit) || 20,
          version: 1, createdAt: Date.now(), updatedAt: Date.now(), archived: false
        });
      }
      toast.success(`${preview.length} savol import qilindi`);
      setPreview([]);
    } catch (e: any) { toast.error(e.message); }
    finally { setBusy(false); }
  }

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-black mb-6">📥 Import markazi</h1>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4">
          <p className="text-sm text-violet-600 dark:text-violet-300 mb-4">
            CSV yoki JSON faylni yuklang. Ustunlar: <code>type,text,optionA,optionB,optionC,optionD,correct,explanation,categoryId,difficulty,points,timeLimit</code>
          </p>
          <input type="file" accept=".csv,.json" onChange={handleFile}
            className="w-full p-3 rounded-xl border-2 border-dashed border-violet-300 dark:border-violet-700 bg-transparent"/>
        </div>
        {preview.length > 0 && (
          <>
            <div className="bg-white dark:bg-white/5 rounded-2xl p-6 mb-4 overflow-x-auto">
              <h2 className="font-black mb-3">Preview ({preview.length})</h2>
              <table className="w-full text-sm">
                <thead><tr className="border-b"><th className="text-left p-2">Type</th><th className="text-left p-2">Text</th><th className="text-left p-2">Correct</th></tr></thead>
                <tbody>
                  {preview.slice(0, 10).map((r, i) => (
                    <tr key={i} className="border-b">
                      <td className="p-2">{r.type}</td>
                      <td className="p-2">{r.text || r.question}</td>
                      <td className="p-2">{r.correct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Button onClick={importRows} disabled={busy} size="lg" className="w-full">✓ Import qilish</Button>
          </>
        )}
      </div>
    </main>
  );
}
