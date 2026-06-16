export enum UserRole {
  GUEST = 'guest',
  USER = 'user'
}

export type Language = 'pt' | 'en' | 'es';

export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  username: string;
  role: UserRole;
  avatarId: string;
  hasSeenTutorial: boolean;
  highScore: number;
  password?: string; // Optional purely for the mock DB logic in Auth
}

export interface Card {
  id: number;
  content: string; // Emoji or Icon name
  isFlipped: boolean;
  isMatched: boolean;
  theme: {
    color: string;
    shadow: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum AppView {
  LOGIN = 'LOGIN',
  HOME = 'HOME',
  GAME = 'GAME',
  LEADERBOARD = 'LEADERBOARD',
  PROFILE = 'PROFILE',
  CHAT = 'CHAT',
  SETTINGS = 'SETTINGS'
}

export type GameMode = 'CLASSIC' | 'TIME_ATTACK';

export interface AnalysisResult {
  text: string;
  loading: boolean;
}

export interface LeaderboardEntry {
  username: string;
  avatar: string;
  score: number;
  timeFormatted: string;
  timestamp: number;
  mode: GameMode;
}