"use client";
import { useEffect, useState, useMemo } from "react";
import { db, Question } from "@/lib/db/schema";
import { QUESTION_TYPES, getQuestionType } from "@/lib/questions/registry";
import { Button } from "@/components/ui/Button";

export default function QuestionBank() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [filterType, setFilterType] = useState<string>("");
  const [search, setSearch] = useState("");

  useEffect(() => { db.questions.toArray().then(setQuestions); }, []);

  const filtered = useMemo(() => {
    return questions.filter(q => {
      if (filterType && q.type !== filterType) return false;
      if (search) {
        const s = search.toLowerCase();
        const text = (q.content.text || q.content.statement || "").toLowerCase();
        if (!text.includes(s)) return false;
      }
      return true;
    });
  }, [questions, filterType, search]);

  async function remove(id: string) {
    if (!confirm("O'chirishni tasdiqlaysizmi?")) return;
    await db.questions.delete(id);
    setQuestions(questions.filter(q => q.id !== id));
  }

  return (
    <main className="min-h-screen p-3 sm:p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6">📚 Savollar Banki ({questions.length})</h1>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 mb-4">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Savol qidirish..."
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent mb-3"/>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setFilterType("")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${!filterType ? "bg-arena-purple text-white" : "bg-violet-100 dark:bg-violet-900"}`}>
              Hammasi
            </button>
            {QUESTION_TYPES.map(t => (
              <button key={t.type} onClick={() => setFilterType(t.type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${filterType === t.type ? "bg-arena-purple text-white" : "bg-violet-100 dark:bg-violet-900"}`}>
                {t.icon} {t.labelUz}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          {filtered.map(q => {
            const meta = getQuestionType(q.type);
            return (
              <div key={q.id} className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{meta.icon}</span>
                      <span className="text-xs bg-violet-100 dark:bg-violet-900 px-2 py-0.5 rounded">{meta.labelUz}</span>
                      <span className="text-xs bg-amber-100 dark:bg-amber-900 px-2 py-0.5 rounded">{q.difficulty}</span>
                    </div>
                    <p className="font-bold break-words">{q.content.text || q.content.statement}</p>
                  </div>
                  <button onClick={() => remove(q.id)} className="text-red-500 px-2 text-xl">🗑</button>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center text-violet-600 dark:text-violet-300 py-10">Savollar topilmadi</div>
          )}
        </div>
      </div>
    </main>
  );
}
