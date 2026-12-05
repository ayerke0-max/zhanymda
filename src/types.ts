export type Lang = 'kk' | 'ru';

export type PageId = 'home' | 'support' | 'mood' | 'tests' | 'blog' | 'emergency';

export interface LocalizedText {
  kk: string;
  ru: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'guide';
  text: string;
  timestamp: string;
  suggestedPage?: {
    page: PageId;
    label: LocalizedText;
  };
}

export type MoodValue = 1 | 2 | 3 | 4 | 5;

export interface MoodEntry {
  id: string;
  dateISO: string;
  dayLabel: string;
  mood: MoodValue;
  note: string;
  createdAt: string;
}

export type BlogCategory =
  | 'all'
  | 'anxiety'
  | 'stress'
  | 'loneliness'
  | 'self_esteem'
  | 'relationships'
  | 'emotional_health';

export interface Article {
  id: string;
  category: Exclude<BlogCategory, 'all'>;
  categoryLabel: LocalizedText;
  readTime: LocalizedText;
  date: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  paragraphs: {
    kk: string[];
    ru: string[];
  };
  takeaway: LocalizedText;
  imageUrl?: string;
  svgVariant?: 'stress' | 'loneliness' | 'self_esteem' | 'emotional_health';
}

export interface TestOption {
  label: LocalizedText;
  score: number;
}

export interface TestQuestion {
  id: string;
  text: LocalizedText;
  options: TestOption[];
}

export interface TestResultBand {
  min: number;
  max: number;
  title: LocalizedText;
  summary: LocalizedText;
  recommendations: {
    kk: string[];
    ru: string[];
  };
}

export interface PsychTest {
  id: 'stress' | 'anxiety' | 'wellbeing';
  title: LocalizedText;
  subtitle: LocalizedText;
  duration: LocalizedText;
  questions: TestQuestion[];
  bands: TestResultBand[];
}
