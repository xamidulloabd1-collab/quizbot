"use client";
import { useApp } from "@/lib/store/useApp";
import uz from "@/messages/uz.json";
import ru from "@/messages/ru.json";
import en from "@/messages/en.json";

const MSGS = { uz, ru, en } as const;

export function useMessages() {
  const lang = useApp(s => s.language);
  return MSGS[lang];
}
