"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import { QUESTION_TYPES } from "@/lib/questions/registry";
import { toast } from "sonner";

interface OptionItem { id: string; text: string; }

export default function NewQuiz() {
  const r = useRouter();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("sci");
  const [difficulty, setDifficulty] = useState("easy");
  const [questions, setQuestions] = useState<any[]>([]);
  const [qType, setQType] = useState("single-choice");
  const [qText, setQText] = useState("");

  // Per-type fields
  const [options, setOptions] = useState<OptionItem[]>([{ id: "a", text: "" }, { id: "b", text: "" }, { id: "c", text: "" }, { id: "d", text: "" }]);
  const [correct, setCorrect] = useState("a");
  const [multiCorrect, setMultiCorrect] = useState<string[]>([]);
  const [tfCorrect, setTfCorrect] = useState(true);
  const [numericAnswer, setNumericAnswer] = useState("");
  const [numericTolerance, setNumericTolerance] = useState("0");
  const [acceptedAnswers, setAcceptedAnswers] = useState("");
  const [matchingPairs, setMatchingPairs] = useState<{ left: string; right: string }[]>([{ left: "", right: "" }, { left: "", right: "" }]);
  const [orderingItems, setOrderingItems] = useState<string[]>(["", "", ""]);
  const [hotspotX, setHotspotX] = useState("50");
  const [hotspotY, setHotspotY] = useState("50");
  const [hotspotRadius, setHotspotRadius] = useState("10");
  const [audioPrompt, setAudioPrompt] = useState("");
  const [openRubric, setOpenRubric] = useState("");

  function resetFields() {
    setQText("");
    setOptions([{ id: "a", text: "" }, { id: "b", text: "" }, { id: "c", text: "" }, { id: "d", text: "" }]);
    setCorrect("a"); setMultiCorrect([]); setTfCorrect(true);
    setNumericAnswer(""); setNumericTolerance("0"); setAcceptedAnswers("");
    setMatchingPairs([{ left: "", right: "" }, { left: "", right: "" }]);
    setOrderingItems(["", "", ""]);
    setHotspotX("50"); setHotspotY("50"); setHotspotRadius("10");
    setAudioPrompt(""); setOpenRubric("");
  }

  function buildContent() {
    switch (qType) {
      case "single-choice": return { text: qText, options: options.filter(o => o.text.trim()), correctOptionId: correct };
      case "multiple-select": return { text: qText, options: options.filter(o => o.text.trim()), correctOptionIds: multiCorrect };
      case "true-false": return { statement: qText, correct: tfCorrect };
      case "short-text": return { text: qText, acceptedAnswers: acceptedAnswers.split(",").map(s => s.trim()).filter(Boolean), caseSensitive: false };
      case "fill-blank": return { text: qText, blanks: [] };
      case "matching": return { text: qText, pairs: matchingPairs.filter(p => p.left && p.right) };
      case "ordering": return { text: qText, items: orderingItems.filter(s => s.trim()), correctOrder: [0, 1, 2].slice(0, orderingItems.filter(s => s.trim()).length) };
      case "numeric": return { text: qText, correct: Number(numericAnswer), tolerance: Number(numericTolerance) };
      case "image-hotspot": return { text: qText, hotspots: [{ x: Number(hotspotX), y: Number(hotspotY), r: Number(hotspotRadius) }] };
      case "image-choice": return { text: qText, imageOptions: options.filter(o => o.text.trim()), correctOptionId: correct };
      case "audio": return { text: qText, audioPrompt, options: options.filter(o => o.text.trim()), correctOptionId: correct };
      case "open-ended": return { text: qText, rubric: openRubric };
      default: return { text: qText };
    }
  }

  function addQuestion() {
    if (!qText.trim()) { toast.error("Savol matnini kiriting"); return; }
    const id = "q-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    setQuestions([...questions, { id, type: qType, content: buildContent() }]);
    resetFields();
    toast.success("Savol qo'shildi");
  }

  async function save() {
    if (!title) { toast.error("Test nomini kiriting"); return; }
    if (questions.length === 0) { toast.error("Kamida 1 savol"); return; }
    const quizId = "quiz-" + Date.now();
    const qIds: string[] = [];
    for (const q of questions) {
      const qid = "q-" + Math.random().toString(36).slice(2, 10);
      qIds.push(qid);
      await db.questions.add({
        id: qid, type: q.type, content: q.content,
        categoryId: category, difficulty: difficulty as any, tags: [], points: 1000, timeLimit: 20,
        version: 1, createdAt: Date.now(), updatedAt: Date.now(), archived: false
      });
    }
    await db.quizzes.add({
      id: quizId, title, description: desc || "Mening testim",
      categoryId: category, tags: [], difficulty,
      questionIds: qIds, scoringConfig: { maxBasePoints: 1000, speedBonus: 200 },
      timerConfig: { mode: "per-question" }, feedbackMode: "immediate",
      passThreshold: 70, status: "published", version: 1, createdAt: Date.now(), updatedAt: Date.now()
    });
    toast.success("Test saqlandi!");
    r.push("/creator");
  }

  return (
    <main className="min-h-screen p-3 sm:p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6">Yangi test yaratish</h1>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Test nomi"
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent mb-3 text-base sm:text-lg font-bold"/>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Tavsif"
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent mb-3 min-h-[70px]"/>
          <div className="grid grid-cols-2 gap-3">
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent">
              <option value="sci">🔬 Fan</option>
              <option value="math">🔢 Matematika</option>
              <option value="eng">🇬🇧 Ingliz tili</option>
              <option value="hist">🏛️ Tarix</option>
              <option value="geo">🌍 Geografiya</option>
              <option value="it">💻 IT</option>
            </select>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
              className="px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent">
              <option value="beginner">Boshlang'ich</option>
              <option value="easy">Oson</option>
              <option value="medium">O'rta</option>
              <option value="hard">Qiyin</option>
              <option value="expert">Ekspert</option>
            </select>
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <h2 className="font-black mb-3">Savol qo'shish</h2>
          <select value={qType} onChange={e => { setQType(e.target.value); resetFields(); }}
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent mb-3">
            {QUESTION_TYPES.map(q => (
              <option key={q.type} value={q.type}>{q.icon} {q.labelUz}</option>
            ))}
          </select>

          <textarea value={qText} onChange={e => setQText(e.target.value)} placeholder="Savol matni"
            className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent mb-3 min-h-[60px]"/>

          {qType === "single-choice" && (
            <div>
              {options.map((o, i) => (
                <div key={o.id} className="flex gap-2 mb-2 items-center">
                  <input type="radio" name="correct" checked={correct === o.id} onChange={() => setCorrect(o.id)} className="w-5 h-5"/>
                  <input value={o.text} onChange={e => { const n = [...options]; n[i].text = e.target.value; setOptions(n); }}
                    placeholder={`Javob ${String.fromCharCode(65 + i)}`}
                    className="flex-1 px-4 py-2.5 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
                </div>
              ))}
              {options.length < 6 && (
                <Button size="sm" variant="secondary" onClick={() => setOptions([...options, { id: String.fromCharCode(97 + options.length), text: "" }])}>+ Javob</Button>
              )}
            </div>
          )}

          {qType === "multiple-select" && (
            <div>
              {options.map((o, i) => (
                <div key={o.id} className="flex gap-2 mb-2 items-center">
                  <input type="checkbox" checked={multiCorrect.includes(o.id)} onChange={e => {
                    setMultiCorrect(e.target.checked ? [...multiCorrect, o.id] : multiCorrect.filter(x => x !== o.id));
                  }} className="w-5 h-5"/>
                  <input value={o.text} onChange={e => { const n = [...options]; n[i].text = e.target.value; setOptions(n); }}
                    placeholder={`Javob ${String.fromCharCode(65 + i)}`}
                    className="flex-1 px-4 py-2.5 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
                </div>
              ))}
            </div>
          )}

          {qType === "true-false" && (
            <div className="flex gap-4">
              <label className="flex items-center gap-2"><input type="radio" checked={tfCorrect === true} onChange={() => setTfCorrect(true)}/> To'g'ri</label>
              <label className="flex items-center gap-2"><input type="radio" checked={tfCorrect === false} onChange={() => setTfCorrect(false)}/> Noto'g'ri</label>
            </div>
          )}

          {qType === "numeric" && (
            <div className="grid grid-cols-2 gap-3">
              <input type="number" value={numericAnswer} onChange={e => setNumericAnswer(e.target.value)} placeholder="To'g'ri son"
                className="px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
              <input type="number" value={numericTolerance} onChange={e => setNumericTolerance(e.target.value)} placeholder="Tolerans"
                className="px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
            </div>
          )}

          {qType === "short-text" && (
            <input value={acceptedAnswers} onChange={e => setAcceptedAnswers(e.target.value)}
              placeholder="Qabul qilinadigan javoblar (vergul bilan): London, London UK"
              className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
          )}

          {qType === "matching" && (
            <div>
              {matchingPairs.map((p, i) => (
                <div key={i} className="grid grid-cols-2 gap-2 mb-2">
                  <input value={p.left} onChange={e => { const n = [...matchingPairs]; n[i].left = e.target.value; setMatchingPairs(n); }}
                    placeholder="Chap" className="px-4 py-2.5 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
                  <input value={p.right} onChange={e => { const n = [...matchingPairs]; n[i].right = e.target.value; setMatchingPairs(n); }}
                    placeholder="O'ng" className="px-4 py-2.5 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
                </div>
              ))}
              <Button size="sm" variant="secondary" onClick={() => setMatchingPairs([...matchingPairs, { left: "", right: "" }])}>+ Juftlik</Button>
            </div>
          )}

          {qType === "ordering" && (
            <div>
              {orderingItems.map((it, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <span className="px-3 py-2 bg-violet-100 dark:bg-violet-900 rounded-lg">{i + 1}</span>
                  <input value={it} onChange={e => { const n = [...orderingItems]; n[i] = e.target.value; setOrderingItems(n); }}
                    placeholder={`Element ${i + 1}`} className="flex-1 px-4 py-2.5 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
                </div>
              ))}
              <Button size="sm" variant="secondary" onClick={() => setOrderingItems([...orderingItems, ""])}>+ Element</Button>
            </div>
          )}

          {qType === "image-hotspot" && (
            <div className="grid grid-cols-3 gap-2">
              <input type="number" value={hotspotX} onChange={e => setHotspotX(e.target.value)} placeholder="X %" className="px-3 py-2 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
              <input type="number" value={hotspotY} onChange={e => setHotspotY(e.target.value)} placeholder="Y %" className="px-3 py-2 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
              <input type="number" value={hotspotRadius} onChange={e => setHotspotRadius(e.target.value)} placeholder="Radius %" className="px-3 py-2 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
            </div>
          )}

          {qType === "image-choice" && (
            <div>
              {options.slice(0, 4).map((o, i) => (
                <div key={o.id} className="flex gap-2 mb-2 items-center">
                  <input type="radio" name="correct" checked={correct === o.id} onChange={() => setCorrect(o.id)} className="w-5 h-5"/>
                  <input value={o.text} onChange={e => { const n = [...options]; n[i].text = e.target.value; setOptions(n); }}
                    placeholder="Rasm URL yoki tavsif" className="flex-1 px-4 py-2.5 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
                </div>
              ))}
            </div>
          )}

          {qType === "audio" && (
            <div>
              <input value={audioPrompt} onChange={e => setAudioPrompt(e.target.value)} placeholder="Audio tavsifi (tinglanadi)"
                className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent mb-2"/>
            </div>
          )}

          {qType === "open-ended" && (
            <textarea value={openRubric} onChange={e => setOpenRubric(e.target.value)} placeholder="Baholash rubrikasi (ixtiyoriy)"
              className="w-full px-4 py-3 rounded-xl border-2 border-violet-200 dark:border-violet-800 bg-transparent"/>
          )}

          {qType === "fill-blank" && (
            <p className="text-xs text-violet-600 dark:text-violet-300">Savol matnida ___ bilan bo'sh joy belgilang.</p>
          )}

          <Button onClick={addQuestion} className="w-full mt-4">+ Savol qo'shish</Button>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <h2 className="font-black mb-3">Savollar: {questions.length}</h2>
          {questions.map((q, i) => (
            <div key={q.id} className="flex items-center justify-between p-3 bg-violet-100 dark:bg-violet-900/30 rounded-xl mb-2">
              <div className="flex-1">
                <span className="font-mono-score text-xs">{i + 1}.</span> <span className="font-bold">{q.content.text || q.content.statement}</span>
              </div>
              <button onClick={() => setQuestions(questions.filter((_, idx) => idx !== i))} className="text-red-500 px-2">✕</button>
            </div>
          ))}
          {questions.length === 0 && <p className="text-sm text-violet-600 dark:text-violet-300">Hozircha savollar yo'q</p>}
        </div>

        <Button onClick={save} size="lg" variant="gold" className="w-full mb-4" disabled={!title || questions.length === 0}>✓ Testni saqlash</Button>
      </div>
    </main>
  );
}
