"use client";
import { useEffect, useState } from "react";
import { db, Quiz, Question } from "@/lib/db/schema";
import { Button } from "@/components/ui/Button";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import { toast } from "sonner";

export default function Reports() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    db.quizzes.toArray().then(setQuizzes);
    db.questions.toArray().then(setQuestions);
  }, []);

  function exportPDF() {
    const doc = new jsPDF();
    doc.setFontSize(20); doc.text("QuizBot Hisoboti", 14, 20);
    doc.setFontSize(10); doc.text(`Sana: ${new Date().toLocaleString()}`, 14, 28);
    let y = 40;
    quizzes.forEach((q, i) => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.setFontSize(14); doc.text(`${i + 1}. ${q.title}`, 14, y);
      doc.setFontSize(10);
      doc.text(`Savollar: ${q.questionIds.length} | Qiyinlik: ${q.difficulty} | Status: ${q.status}`, 14, y + 6);
      y += 18;
    });
    doc.save("quizbot-reports.pdf");
    toast.success("PDF yuklab olindi");
  }

  function exportXLSX() {
    const wb = XLSX.utils.book_new();
    const quizWs = XLSX.utils.json_to_sheet(quizzes.map(q => ({
      id: q.id, title: q.title, description: q.description,
      questions: q.questionIds.length, difficulty: q.difficulty, status: q.status
    })));
    XLSX.utils.book_append_sheet(wb, quizWs, "Quizzes");
    const qWs = XLSX.utils.json_to_sheet(questions.map(q => ({
      id: q.id, type: q.type, text: q.content.text || q.content.statement,
      category: q.categoryId, difficulty: q.difficulty, points: q.points
    })));
    XLSX.utils.book_append_sheet(wb, qWs, "Questions");
    XLSX.writeFile(wb, "quizbot-quizzes.xlsx");
    toast.success("XLSX yuklab olindi");
  }

  function exportCSV() {
    const csv = Papa.unparse(quizzes.map(q => ({
      id: q.id, title: q.title, description: q.description,
      questions: q.questionIds.length, difficulty: q.difficulty, status: q.status
    })));
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "quizbot-quizzes.csv"; a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV yuklab olindi");
  }

  return (
    <main className="min-h-screen p-3 sm:p-6 bg-gradient-to-br from-violet-100 to-purple-200 dark:from-arena-midnight dark:to-violet-950">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-4 sm:mb-6">📊 Hisobotlar</h1>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6 mb-4">
          <h2 className="font-black mb-3">Eksport formatlari</h2>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <Button onClick={exportPDF} variant="secondary">📄 PDF</Button>
            <Button onClick={exportXLSX} variant="secondary">📊 XLSX</Button>
            <Button onClick={exportCSV} variant="secondary">📋 CSV</Button>
          </div>
        </div>
        <div className="bg-white dark:bg-white/5 rounded-2xl p-4 sm:p-6">
          <h2 className="font-black mb-3">Statistika</h2>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Testlar" value={quizzes.length}/>
            <Stat label="Savollar" value={questions.length}/>
            <Stat label="O'rtacha savol/test" value={quizzes.length ? Math.round(questions.length / quizzes.length) : 0}/>
            <Stat label="Oson savollar" value={questions.filter(q => q.difficulty === "easy").length}/>
          </div>
        </div>
      </div>
    </main>
  );
}
function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div className="bg-violet-100 dark:bg-violet-900/30 rounded-xl p-4 text-center">
      <div className="text-xs text-violet-600 dark:text-violet-300 mb-1">{label}</div>
      <div className="text-2xl font-black font-mono-score text-arena-purple">{value}</div>
    </div>
  );
}
