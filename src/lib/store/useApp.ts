"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  language: "uz" | "ru" | "en";
  activeProfileId: string;
  onboardingComplete: boolean;
  soundEnabled: boolean;
  reducedMotion: boolean;
  setLanguage: (l: "uz" | "ru" | "en") => void;
  setProfile: (id: string) => void;
  completeOnboarding: () => void;
  toggleSound: () => void;
  toggleReducedMotion: () => void;
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      language: "uz", activeProfileId: "me",
      onboardingComplete: false, soundEnabled: true, reducedMotion: false,
      setLanguage: (l) => set({ language: l }),
      setProfile: (id) => set({ activeProfileId: id }),
      completeOnboarding: () => set({ onboardingComplete: true }),
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      toggleReducedMotion: () => set((s) => ({ reducedMotion: !s.reducedMotion })),
    }),
    { name: "quizbot-app" }
  )
);
