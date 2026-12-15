import jsPDF from "jspdf";

export interface CertData {
  recipient: string; quizTitle: string; score: number;
  accuracy: number; date: string; certId: string;
}
export type TemplateId = "champion" | "academic" | "explorer" | "minimal" | "geometric" | "gold";
export const TEMPLATES: { id: TemplateId; name: string; icon: string }[] = [
  { id: "champion",  name: "Arena Champion",     icon: "🏆" },
  { id: "academic",  name: "Modern Academic",    icon: "🎓" },
  { id: "explorer",  name: "Knowledge Explorer", icon: "🧭" },
  { id: "minimal",   name: "Minimal Achievement",icon: "✨" },
  { id: "geometric", name: "Geometric Victory",  icon: "🔷" },
  { id: "gold",      name: "Classic Gold",       icon: "🥇" },
];

export function generateCertificate(d: CertData, template: TemplateId): jsPDF {
  const doc = new jsPDF({ orientation: "landscape", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  const purple: [number, number, number] = [109, 40, 217];
  const gold: [number, number, number] = [255, 209, 102];
  const mint: [number, number, number] = [45, 212, 191];
  const dark: [number, number, number] = [21, 17, 38];
  const white: [number, number, number] = [255, 255, 255];

  doc.setFont("helvetica", "bold");

  if (template === "champion") {
    doc.setFillColor(...purple); doc.rect(0, 0, W, 35, "F");
    doc.setFillColor(...gold); doc.rect(0, H - 35, W, 35, "F");
    doc.setTextColor(...white); doc.setFontSize(22);
    doc.text("ARENA CHAMPION", W / 2, 23, { align: "center" });
    doc.setTextColor(...dark); doc.setFontSize(44);
    doc.text("Certificate", W / 2, 90, { align: "center" });
  } else if (template === "academic") {
    doc.setDrawColor(...purple); doc.setLineWidth(4); doc.rect(15, 15, W - 30, H - 30);
    doc.setDrawColor(...gold); doc.setLineWidth(1.2); doc.rect(24, 24, W - 48, H - 48);
    doc.setTextColor(...purple); doc.setFontSize(18);
    doc.text("ACADEMIC EXCELLENCE", W / 2, 60, { align: "center" });
    doc.setTextColor(...dark); doc.setFontSize(42);
    doc.text("Certificate of Achievement", W / 2, 100, { align: "center" });
  } else if (template === "explorer") {
    doc.setFillColor(...mint); doc.circle(60, 60, 30, "F");
    doc.setFillColor(...gold); doc.circle(W - 60, H - 60, 25, "F");
    doc.setTextColor(...dark); doc.setFontSize(42);
    doc.text("Knowledge Explorer", W / 2, 90, { align: "center" });
  } else if (template === "minimal") {
    doc.setDrawColor(...purple); doc.setLineWidth(0.8);
    doc.line(60, 60, W - 60, 60);
    doc.line(60, 60, 60, H - 60);
    doc.setTextColor(...dark); doc.setFontSize(38);
    doc.text("Certified", W / 2, 110, { align: "center" });
  } else if (template === "geometric") {
    doc.setFillColor(...purple); doc.triangle(0, 0, 90, 0, 0, 90, "F");
    doc.setFillColor(...gold); doc.triangle(0, 0, 50, 0, 0, 50, "F");
    doc.setFillColor(...purple); doc.triangle(W, H, W - 90, H, W, H - 90, "F");
    doc.setFillColor(...gold); doc.triangle(W, H, W - 50, H, W, H - 50, "F");
    doc.setTextColor(...dark); doc.setFontSize(42);
    doc.text("Victory", W / 2, 100, { align: "center" });
  } else if (template === "gold") {
    doc.setFillColor(...gold); doc.rect(0, 0, W, H, "F");
    doc.setFillColor(...purple); doc.rect(20, 20, W - 40, H - 40, "F");
    doc.setTextColor(...gold); doc.setFontSize(46);
    doc.text("CLASSIC GOLD", W / 2, 90, { align: "center" });
  }

  doc.setTextColor(...dark); doc.setFontSize(20);
  doc.text("Presented to", W / 2, 130, { align: "center" });
  doc.setFontSize(36);
  doc.text(d.recipient, W / 2, 165, { align: "center" });
  doc.setFontSize(18);
  doc.text(`For: ${d.quizTitle}`, W / 2, 195, { align: "center" });
  doc.setFontSize(14);
  doc.text(`Score: ${d.score}  ·  Accuracy: ${d.accuracy}%`, W / 2, 220, { align: "center" });
  doc.setFontSize(10);
  doc.text(`Date: ${d.date}  ·  ID: ${d.certId}`, W / 2, H - 30, { align: "center" });
  doc.text("QuizBot · Local Completion Certificate", W / 2, H - 20, { align: "center" });

  return doc;
}
