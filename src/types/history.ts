export type AgeMode = 'age5' | 'age8';

export type QuestionType = 'multiple-choice' | 'true-false' | 'order';

export type IllustrationId =
  | 'titanic-shipyard'
  | 'titanic-palace'
  | 'titanic-iceberg'
  | 'titanic-rescue'
  | 'titanic-wreck'
  | 'egypt-nile'
  | 'egypt-pharaoh'
  | 'egypt-pyramids'
  | 'egypt-mummies'
  | 'egypt-hieroglyphs';

export interface StorySlide {
  id: string;
  title: string;
  illustrationId: IllustrationId;
  textAge8: string;
  textAge5: string;
  funFact?: string;
}

export interface QuizOption {
  id: string;
  labelAge8: string;
  labelAge5: string;
  emoji: string;
}

export interface OrderItem {
  id: string;
  labelAge8: string;
  labelAge5: string;
  emoji: string;
}

export interface QuizQuestion {
  id: string;
  cardId: string;
  type: QuestionType;
  promptAge8: string;
  promptAge5: string;
  options?: QuizOption[];
  correctOptionId?: string;
  correctBool?: boolean;
  /** Items listed in their TRUE chronological order (earliest -> latest). */
  orderItems?: OrderItem[];
  explanationAge8: string;
  explanationAge5: string;
}

export interface Mission {
  id: string;
  dayNumber: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  badgeEmoji: string;
  badgeName: string;
  videoUrl?: string;
  slides: StorySlide[];
  questions: QuizQuestion[];
}

export interface HistorySegment {
  id: string;
  title: string;
  era: string;
  subtitle: string;
  emoji: string;
  themeColor: string;
  accentColor: string;
  gradient: string;
  heroIllustrationId: IllustrationId;
  descriptionAge8: string;
  descriptionAge5: string;
  missions: Mission[];
}

export interface FutureSegmentIdea {
  id: string;
  title: string;
  era: string;
  emoji: string;
  teaser: string;
  themeColor: string;
}

export type LeitnerBox = 1 | 2 | 3 | 4 | 5;

export interface CardReviewState {
  cardId: string;
  segmentId: string;
  box: LeitnerBox;
  nextReviewDate: string; // YYYY-MM-DD local date
  correctCount: number;
  wrongCount: number;
  lastReviewedAt: string; // ISO timestamp
}

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  ageMode: AgeMode;
  streakDays: number;
  lastActiveDate: string | null;
  minutesToday: number;
  todayDate: string;
  completedMissionIds: string[];
  earnedBadges: string[];
  reviews: Record<string, CardReviewState>;
}

export interface AppSettings {
  soundEnabled: boolean;
  autoNarrateAge5: boolean;
  customVideoUrls: Record<string, string>; // missionId -> YouTube/video URL
}

export interface AppState {
  activeProfileId: string;
  profiles: ChildProfile[];
  settings: AppSettings;
}
