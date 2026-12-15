import Dexie, { Table } from "dexie";

export interface Profile {
  id: string; nickname: string; avatar: string;
  language: "uz" | "ru" | "en"; interests: string[];
  createdAt: number; archived: boolean;
}
export interface Category {
  id: string; name: string; nameRu?: string; nameEn?: string;
  icon: string; color: string; parentId?: string; sortOrder: number; active: boolean;
}
export interface Question {
  id: string; type: string; content: any;
  explanation?: string; categoryId: string;
  difficulty: "beginner"|"easy"|"medium"|"hard"|"expert";
  tags: string[]; points: number; timeLimit: number;
  version: number; createdAt: number; updatedAt: number; archived: boolean;
}
export interface Quiz {
  id: string; title: string; description: string;
  categoryId: string; tags: string[]; difficulty: string;
  questionIds: string[]; scoringConfig: any; timerConfig: any;
  feedbackMode: "immediate"|"end"; passThreshold: number;
  status: "draft"|"ready"|"published"|"archived";
  version: number; createdAt: number; updatedAt: number;
}
export interface XPEvent {
  id: string; profileId: string; amount: number;
  reason: string; eventKey: string; createdAt: number;
}
export interface EarnedAchievement {
  id: string; profileId: string; achievementId: string; earnedAt: number;
}
export interface Certificate {
  id: string; profileId: string; sessionId: string;
  quizTitle: string; score: number; accuracy: number;
  template: string; issuedAt: number;
}
export interface Tournament {
  id: string; name: string; format: "elimination"|"round-robin";
  participantIds: string[]; quizId: string;
  status: "draft"|"ready"|"in-progress"|"completed";
  matches: any[]; createdAt: number;
}
export interface BotMessage {
  id: string; sessionId: string; role: "user"|"bot";
  text: string; payload?: any; createdAt: number;
}

class QuizBotDB extends Dexie {
  profiles!: Table<Profile, string>;
  categories!: Table<Category, string>;
  questions!: Table<Question, string>;
  quizzes!: Table<Quiz, string>;
  xpEvents!: Table<XPEvent, string>;
  achievements!: Table<EarnedAchievement, string>;
  certificates!: Table<Certificate, string>;
  tournaments!: Table<Tournament, string>;
  botMessages!: Table<BotMessage, string>;
  favorites!: Table<{ id: string; quizId: string }, string>;

  constructor() {
    super("quizbot");
    this.version(1).stores({
      profiles: "id, nickname, archived",
      categories: "id, name, active, sortOrder",
      questions: "id, type, categoryId, difficulty, archived",
      quizzes: "id, title, categoryId, status, difficulty",
      xpEvents: "id, profileId, eventKey, createdAt",
      achievements: "id, profileId, achievementId, earnedAt",
      certificates: "id, profileId, sessionId",
      tournaments: "id, status, format",
      botMessages: "id, sessionId, createdAt",
      favorites: "id, quizId",
    });
  }
}
export const db = new QuizBotDB();
