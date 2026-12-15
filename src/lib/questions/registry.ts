export type QuestionType =
  | "single-choice" | "multiple-select" | "true-false"
  | "short-text" | "fill-blank" | "matching"
  | "ordering" | "numeric" | "image-hotspot"
  | "image-choice" | "audio" | "open-ended";

export interface QuestionTypeMeta {
  type: QuestionType; labelUz: string; labelEn: string;
  icon: string; multipleAnswers: boolean; needsMedia: boolean; autoScored: boolean;
}

export const QUESTION_TYPES: QuestionTypeMeta[] = [
  { type: "single-choice",   labelUz: "Bitta to'g'ri javob", labelEn: "Single Choice",    icon: "🔘", multipleAnswers: false, needsMedia: false, autoScored: true },
  { type: "multiple-select", labelUz: "Bir nechta javob",    labelEn: "Multiple Select",  icon: "☑️", multipleAnswers: true,  needsMedia: false, autoScored: true },
  { type: "true-false",      labelUz: "To'g'ri / Noto'g'ri", labelEn: "True / False",     icon: "⚖️", multipleAnswers: false, needsMedia: false, autoScored: true },
  { type: "short-text",      labelUz: "Qisqa yozma",         labelEn: "Short Answer",     icon: "✍️", multipleAnswers: false, needsMedia: false, autoScored: true },
  { type: "fill-blank",      labelUz: "Bo'sh joyni to'ldir", labelEn: "Fill in the Blank",icon: "🧩", multipleAnswers: false, needsMedia: false, autoScored: true },
  { type: "matching",        labelUz: "Juftliklar",          labelEn: "Matching Pairs",   icon: "🔗", multipleAnswers: true,  needsMedia: false, autoScored: true },
  { type: "ordering",        labelUz: "Ketma-ketlik",        labelEn: "Ordering",         icon: "📊", multipleAnswers: true,  needsMedia: false, autoScored: true },
  { type: "numeric",         labelUz: "Raqamli javob",       labelEn: "Numeric Answer",   icon: "🔢", multipleAnswers: false, needsMedia: false, autoScored: true },
  { type: "image-hotspot",   labelUz: "Rasmda belgi",        labelEn: "Image Hotspot",    icon: "🎯", multipleAnswers: false, needsMedia: true,  autoScored: true },
  { type: "image-choice",    labelUz: "Rasm tanlash",        labelEn: "Image Choice",     icon: "🖼️", multipleAnswers: false, needsMedia: true,  autoScored: true },
  { type: "audio",           labelUz: "Ovozli savol",        labelEn: "Audio Question",   icon: "🔊", multipleAnswers: false, needsMedia: true,  autoScored: true },
  { type: "open-ended",      labelUz: "Erkin yozma",         labelEn: "Open-ended",       icon: "📝", multipleAnswers: false, needsMedia: false, autoScored: false },
];

export function getQuestionType(type: string): QuestionTypeMeta {
  return QUESTION_TYPES.find(q => q.type === type) ?? QUESTION_TYPES[0];
}
