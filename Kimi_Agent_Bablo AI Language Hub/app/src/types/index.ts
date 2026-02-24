// Language Mode Types
export type LanguageMode = 'english' | 'english-urdu' | 'urdu';

// Lesson Types
export type LessonLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Lesson {
  id: string;
  title: string;
  titleUrdu: string;
  description: string;
  descriptionUrdu: string;
  level: LessonLevel;
  order: number;
  content: LessonContent[];
  vocabulary: VocabularyItem[];
  isLocked: boolean;
  isCompleted: boolean;
  score?: number;
}

export interface LessonContent {
  id: string;
  type: 'dialogue' | 'explanation' | 'practice' | 'quiz';
  english: string;
  urdu: string;
  transliteration?: string;
  audioUrl?: string;
}

export interface VocabularyItem {
  id: string;
  word: string;
  meaning: string;
  pronunciation: string;
  example: string;
  exampleUrdu: string;
  audioUrl?: string;
}

// User Progress Types
export interface UserProgress {
  totalLessonsCompleted: number;
  totalScore: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  badges: Badge[];
  lessonProgress: Record<string, LessonProgress>;
  vocabularyLearned: string[];
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  score: number;
  attempts: number;
  lastAttemptDate: string;
}

export interface Badge {
  id: string;
  name: string;
  nameUrdu: string;
  description: string;
  descriptionUrdu: string;
  icon: string;
  earnedAt: string;
}

// Conversation Types
export interface ConversationMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
  textUrdu?: string;
  timestamp: number;
  corrections?: Correction[];
}

export interface Correction {
  original: string;
  corrected: string;
  explanation: string;
  explanationUrdu: string;
}

// Roleplay Types
export interface RoleplayScenario {
  id: string;
  title: string;
  titleUrdu: string;
  description: string;
  descriptionUrdu: string;
  icon: string;
  difficulty: LessonLevel;
}

// Daily Word Types
export interface DailyWord {
  id: string;
  word: string;
  meaning: string;
  pronunciation: string;
  partOfSpeech: string;
  example: string;
  exampleUrdu: string;
  date: string;
}

// Navigation Types
export type Section = 'home' | 'speaking' | 'reading' | 'vocabulary' | 'conversation' | 'dashboard' | 'about';

// AI Voice Settings
export interface VoiceSettings {
  speed: number;
  pitch: number;
  volume: number;
}

// Quiz Types
export interface QuizQuestion {
  id: string;
  question: string;
  questionUrdu: string;
  options: string[];
  optionsUrdu: string[];
  correctAnswer: number;
  explanation: string;
  explanationUrdu: string;
}
