import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { LanguageMode, UserProgress, DailyWord } from '@/types';

interface LanguageContextType {
  // Language Mode
  languageMode: LanguageMode;
  setLanguageMode: (mode: LanguageMode) => void;
  
  // Translations
  t: (key: string) => string;
  
  // User Progress
  userProgress: UserProgress;
  updateProgress: (progress: Partial<UserProgress>) => void;
  completeLesson: (lessonId: string, score: number) => void;
  
  // Current Section
  currentSection: string;
  setCurrentSection: (section: string) => void;
  
  // Voice Settings
  voiceSpeed: number;
  setVoiceSpeed: (speed: number) => void;
  
  // Daily Words
  dailyWords: DailyWord[];
  markWordAsLearned: (wordId: string) => void;
}

const translations: Record<string, Record<string, string>> = {
  english: {
    // Navigation
    'nav.home': 'Home',
    'nav.speaking': 'Speaking Practice',
    'nav.reading': 'Reading & Study',
    'nav.vocabulary': 'Vocabulary',
    'nav.conversation': 'Daily Conversation',
    'nav.dashboard': 'Dashboard',
    'nav.about': 'About',
    
    // Language Modes
    'mode.english': 'English Mode',
    'mode.english-urdu': 'English + Urdu',
    'mode.urdu': 'Full Urdu Mode',
    
    // Hero Section
    'hero.title': 'Learn English with Bablo',
    'hero.subtitle': 'Your friendly AI tutor for speaking, reading, and mastering English',
    'hero.startLearning': 'Start Learning',
    'hero.exploreLessons': 'Explore Lessons',
    
    // Main Options
    'option.speaking.title': 'Speaking Practice',
    'option.speaking.desc': 'Practice speaking with AI voice conversations',
    'option.reading.title': 'Reading & Study',
    'option.reading.desc': 'Structured lessons from beginner to advanced',
    'option.vocabulary.title': 'Vocabulary Builder',
    'option.vocabulary.desc': 'Learn new words with pronunciation and examples',
    'option.conversation.title': 'Daily Conversation',
    'option.conversation.desc': 'Role-play real-life scenarios',
    
    // Lesson Levels
    'level.beginner': 'Beginner',
    'level.intermediate': 'Intermediate',
    'level.advanced': 'Advanced',
    
    // Lesson Actions
    'lesson.start': 'Start Lesson',
    'lesson.continue': 'Continue',
    'lesson.completed': 'Completed',
    'lesson.locked': 'Locked',
    'lesson.next': 'Next Lesson',
    'lesson.previous': 'Previous',
    'lesson.practice': 'Practice',
    
    // AI Conversation
    'ai.greeting': 'Hello! I am Bablo. Let\'s practice English together!',
    'ai.listening': 'I\'m listening...',
    'ai.thinking': 'Thinking...',
    'ai.speakNow': 'Speak now',
    'ai.yourTurn': 'Your turn to speak',
    
    // Buttons
    'button.speak': 'Speak',
    'button.listen': 'Listen',
    'button.repeat': 'Repeat',
    'button.next': 'Next',
    'button.back': 'Back',
    'button.close': 'Close',
    'button.save': 'Save',
    'button.cancel': 'Cancel',
    'button.practice': 'Practice',
    'button.test': 'Test',
    
    // Progress
    'progress.title': 'Your Progress',
    'progress.lessonsCompleted': 'Lessons Completed',
    'progress.totalScore': 'Total Score',
    'progress.currentStreak': 'Current Streak',
    'progress.days': 'days',
    'progress.keepItUp': 'Keep it up!',
    
    // Vocabulary
    'vocab.dailyWords': 'Daily 10 Words',
    'vocab.practiceWord': 'Practice Word',
    'vocab.meaning': 'Meaning',
    'vocab.pronunciation': 'Pronunciation',
    'vocab.example': 'Example',
    
    // Badges
    'badge.firstLesson': 'First Step',
    'badge.streak7': 'Week Warrior',
    'badge.streak30': 'Monthly Master',
    'badge.vocab50': 'Word Wizard',
    'badge.speakingPro': 'Speaking Pro',
    
    // Footer
    'footer.createdBy': 'Created by Muhammad Usman',
    'footer.rights': 'All rights reserved',
    
    // About
    'about.title': 'About Bablo',
    'about.description': 'Bablo is an AI-powered educational platform designed to help Urdu-speaking learners master English through interactive lessons, voice conversations, and personalized feedback.',
    'about.mission': 'Our Mission',
    'about.missionText': 'To make English learning accessible, enjoyable, and effective for everyone, regardless of their background or starting level.',
    'about.creator': 'About the Creator',
    'about.creatorText': 'Bablo was created by Muhammad Usman, a passionate educator and developer dedicated to bridging language barriers through technology.',
    
    // Voice Settings
    'voice.speed': 'Voice Speed',
    'voice.slow': 'Slow',
    'voice.normal': 'Normal',
    'voice.fast': 'Fast',
    
    // Errors
    'error.microphone': 'Please allow microphone access to practice speaking',
    'error.general': 'Something went wrong. Please try again.',
    
    // Success
    'success.lessonComplete': 'Congratulations! Lesson completed!',
    'success.newBadge': 'You earned a new badge!',
  },
  
  urdu: {
    // Navigation
    'nav.home': 'ہوم',
    'nav.speaking': 'Speaking مشق',
    'nav.reading': 'پڑھنا اور پڑھنا',
    'nav.vocabulary': 'ذخیرہ الفاظ',
    'nav.conversation': 'روزمرہ گفتگو',
    'nav.dashboard': 'ڈیش بورڈ',
    'nav.about': 'ہمارے بارے میں',
    
    // Language Modes
    'mode.english': 'انگریزی موڈ',
    'mode.english-urdu': 'انگریزی + اردو',
    'mode.urdu': 'مکمل اردو موڈ',
    
    // Hero Section
    'hero.title': 'Bablo کے ساتھ انگریزی سیکھیں',
    'hero.subtitle': 'Speaking، پڑھنے، اور انگریزی میں مہارت حاصل کرنے کے لیے آپ کا دوستانہ AI ٹیوٹر',
    'hero.startLearning': 'سیکھنا شروع کریں',
    'hero.exploreLessons': 'سبق دریافت کریں',
    
    // Main Options
    'option.speaking.title': 'Speaking مشق',
    'option.speaking.desc': 'AI وائس گفتگو کے ساتھ Speaking مشق کریں',
    'option.reading.title': 'پڑھنا اور پڑھنا',
    'option.reading.desc': 'ابتدائی سے اعلی درجے تک منظم سبق',
    'option.vocabulary.title': 'ذخیرہ الفاظ بلڈر',
    'option.vocabulary.desc': 'تلفظ اور مثالوں کے ساتھ نئے الفاظ سیکھیں',
    'option.conversation.title': 'روزمرہ گفتگو',
    'option.conversation.desc': 'حقیقی زندگی کے منظرناموں کا کردار ادا کریں',
    
    // Lesson Levels
    'level.beginner': 'ابتدائی',
    'level.intermediate': 'درمیانی',
    'level.advanced': 'اعلی',
    
    // Lesson Actions
    'lesson.start': 'سبق شروع کریں',
    'lesson.continue': 'جاری رکھیں',
    'lesson.completed': 'مکمل شدہ',
    'lesson.locked': 'مقفل',
    'lesson.next': 'اگلا سبق',
    'lesson.previous': 'پچھلا',
    'lesson.practice': 'مشق',
    
    // AI Conversation
    'ai.greeting': 'ہیلو! میں Bablo ہوں۔ آئو انگریزی مشق کریں!',
    'ai.listening': 'میں سن رہا ہوں...',
    'ai.thinking': 'سوچ رہا ہوں...',
    'ai.speakNow': 'اب بولیں',
    'ai.yourTurn': 'آپ کی باری بولنے کی',
    
    // Buttons
    'button.speak': 'بولیں',
    'button.listen': 'سنیں',
    'button.repeat': 'دہرائیں',
    'button.next': 'اگلا',
    'button.back': 'پیچھے',
    'button.close': 'بند کریں',
    'button.save': 'محفوظ کریں',
    'button.cancel': 'منسوخ کریں',
    'button.practice': 'مشق',
    'button.test': 'ٹیسٹ',
    
    // Progress
    'progress.title': 'آپ کی ترقی',
    'progress.lessonsCompleted': 'مکمل شدہ اسباق',
    'progress.totalScore': 'کل اسکور',
    'progress.currentStreak': 'موجودہ سلسلہ',
    'progress.days': 'دن',
    'progress.keepItUp': 'ایسے ہی جاری رکھیں!',
    
    // Vocabulary
    'vocab.dailyWords': 'روزانہ 10 الفاظ',
    'vocab.practiceWord': 'لفظ مشق کریں',
    'vocab.meaning': 'معنی',
    'vocab.pronunciation': 'تلفظ',
    'vocab.example': 'مثال',
    
    // Badges
    'badge.firstLesson': 'پہلا قدم',
    'badge.streak7': 'ہفتہ وار جنگجو',
    'badge.streak30': 'ماہانہ ماسٹر',
    'badge.vocab50': 'لفظ جادوگر',
    'badge.speakingPro': 'Speaking ماہر',
    
    // Footer
    'footer.createdBy': 'محمد عثمان نے بنایا',
    'footer.rights': 'جملہ حقوق محفوظ ہیں',
    
    // About
    'about.title': 'Bablo کے بارے میں',
    'about.description': 'Bablo ایک AI پر مبنی تعلیمی پلیٹ فارم ہے جو اردو بولنے والے سیکھنے والوں کو انٹرایکٹو اسباق، وائس گفتگو، اور ذاتی نوعیت کی رائے کے ذریعے انگریزی میں مہارت حاصل کرنے میں مدد کرنے کے لیے ڈیزائن کیا گیا ہے۔',
    'about.mission': 'ہمارا مشن',
    'about.missionText': 'انگریزی سیکھنا سب کے لیے قابل رسائی، خوشگوار، اور مؤثر بنانا، چاہے ان کی پس منظر یا شروعاتی سطح کچھ بھی ہو۔',
    'about.creator': 'خالق کے بارے میں',
    'about.creatorText': 'Bablo محمد عثمان نے بنایا ہے، ایک پرجوش مدرس اور ڈویلپر جو ٹیکنالوجی کے ذریعے زبان کی رکاوٹوں کو ختم کرنے کے لیے وقف ہے۔',
    
    // Voice Settings
    'voice.speed': 'آواز کی رفتار',
    'voice.slow': 'آہستہ',
    'voice.normal': 'عام',
    'voice.fast': 'تیز',
    
    // Errors
    'error.microphone': 'Speaking مشق کرنے کے لیے مائیکروفون کی رسائی کی اجازت دیں',
    'error.general': 'کچھ غلط ہو گیا۔ براہ کرم دوبارہ کوشش کریں۔',
    
    // Success
    'success.lessonComplete': 'مبارک ہو! سبق مکمل ہو گیا!',
    'success.newBadge': 'آپ نے ایک نیا بیج حاصل کیا!',
  }
};

const defaultUserProgress: UserProgress = {
  totalLessonsCompleted: 0,
  totalScore: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  badges: [],
  lessonProgress: {},
  vocabularyLearned: [],
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [languageMode, setLanguageModeState] = useState<LanguageMode>('english');
  const [userProgress, setUserProgress] = useState<UserProgress>(defaultUserProgress);
  const [currentSection, setCurrentSection] = useState('home');
  const [voiceSpeed, setVoiceSpeed] = useState(1);
  const [dailyWords] = useState<DailyWord[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedMode = localStorage.getItem('bablo-language-mode') as LanguageMode;
    const savedProgress = localStorage.getItem('bablo-user-progress');
    const savedVoiceSpeed = localStorage.getItem('bablo-voice-speed');
    
    if (savedMode) setLanguageModeState(savedMode);
    if (savedProgress) setUserProgress(JSON.parse(savedProgress));
    if (savedVoiceSpeed) setVoiceSpeed(Number(savedVoiceSpeed));
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    localStorage.setItem('bablo-language-mode', languageMode);
  }, [languageMode]);

  useEffect(() => {
    localStorage.setItem('bablo-user-progress', JSON.stringify(userProgress));
  }, [userProgress]);

  useEffect(() => {
    localStorage.setItem('bablo-voice-speed', String(voiceSpeed));
  }, [voiceSpeed]);

  const setLanguageMode = useCallback((mode: LanguageMode) => {
    setLanguageModeState(mode);
    document.body.setAttribute('dir', mode === 'urdu' ? 'rtl' : 'ltr');
  }, []);

  const t = useCallback((key: string): string => {
    const lang = languageMode === 'urdu' ? 'urdu' : 'english';
    return translations[lang]?.[key] || translations.english[key] || key;
  }, [languageMode]);

  const updateProgress = useCallback((progress: Partial<UserProgress>) => {
    setUserProgress(prev => ({ ...prev, ...progress }));
  }, []);

  const completeLesson = useCallback((lessonId: string, score: number) => {
    setUserProgress(prev => {
      const today = new Date().toISOString().split('T')[0];
      const newLessonProgress = {
        ...prev.lessonProgress,
        [lessonId]: {
          lessonId,
          completed: true,
          score,
          attempts: (prev.lessonProgress[lessonId]?.attempts || 0) + 1,
          lastAttemptDate: today,
        }
      };

      // Update streak
      let newStreak = prev.currentStreak;
      const lastActive = new Date(prev.lastActiveDate);
      const todayDate = new Date(today);
      const diffDays = Math.floor((todayDate.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        newStreak = prev.currentStreak + 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }

      return {
        ...prev,
        totalLessonsCompleted: prev.totalLessonsCompleted + 1,
        totalScore: prev.totalScore + score,
        currentStreak: newStreak,
        longestStreak: Math.max(newStreak, prev.longestStreak),
        lastActiveDate: today,
        lessonProgress: newLessonProgress,
      };
    });
  }, []);

  const markWordAsLearned = useCallback((wordId: string) => {
    setUserProgress(prev => ({
      ...prev,
      vocabularyLearned: [...prev.vocabularyLearned, wordId],
    }));
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        languageMode,
        setLanguageMode,
        t,
        userProgress,
        updateProgress,
        completeLesson,
        currentSection,
        setCurrentSection,
        voiceSpeed,
        setVoiceSpeed,
        dailyWords,
        markWordAsLearned,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
