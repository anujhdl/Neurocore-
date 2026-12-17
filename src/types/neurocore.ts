export type SkillKey = 'memory' | 'speed' | 'observation' | 'logic' | 'psychology';

export type MentalistLevel =
  | 'Beginner'
  | 'Apprentice'
  | 'Observer'
  | 'Tactician'
  | 'Profiler'
  | 'Mentalist';

export type ModuleKey =
  | 'memory'
  | 'speed'
  | 'observation'
  | 'logic'
  | 'psychology'
  | 'mission'
  | 'journal';

export type AttemptType = 'daily_module' | 'baseline' | 'weekly_retest' | 'spaced_review';

export type SkillRatings = Record<SkillKey, number>;
export type DifficultyLevels = Record<SkillKey, number>;

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  level: MentalistLevel;
  xp: number;
  streak: number;
  longestStreak: number;
  lastCompletedDate: string;
  baselineCompleted: boolean;
  lastWeeklyRetestDate: string;
  currentDayNumber: number;
  skillRatings: SkillRatings;
  difficultyLevels: DifficultyLevels;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TrainingAttempt {
  id?: string;
  userId: string;
  dateKey: string;
  dayNumber: number;
  attemptType: AttemptType;
  skill: SkillKey | 'baseline';
  moduleId: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  timeTakenSec: number;
  difficulty: number;
  wrongItemIds: string[];
  details: string;
  createdAt?: unknown;
}

export interface DailySession {
  userId: string;
  dateKey: string;
  dayNumber: number;
  completedModules: ModuleKey[];
  psychologyDone: boolean;
  dayCompleted: boolean;
  missionText: string;
  missionNote: string;
  missionDone: boolean;
  journalRecalledEvents: string;
  journalObservationDetail: string;
  journalClarityRating: number;
  journalDone: boolean;
  totalScore: number;
  totalTimeSec: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SpacedReviewItem {
  id?: string;
  userId: string;
  itemId: string;
  category: 'psychology_lesson' | 'wrong_answer' | 'memory_card';
  title: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string;
  lastResult: 'correct' | 'wrong' | 'pending';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CoachReport {
  id?: string;
  userId: string;
  weekKey: string;
  weakestSkill: string;
  strongestSkill: string;
  summary: string;
  focusPlan: string[];
  drillRecommendation: string;
  createdAt?: unknown;
}

export interface MultipleChoiceQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface VisualSvgElement {
  kind:
    | 'clock'
    | 'chair'
    | 'table'
    | 'lamp'
    | 'book'
    | 'mug'
    | 'laptop'
    | 'bag'
    | 'plant'
    | 'sign'
    | 'key'
    | 'frame'
    | 'umbrella'
    | 'bottle'
    | 'phone'
    | 'folder';
  x: number;
  y: number;
  color: string;
  label?: string;
  count?: number;
  hour?: number;
  minute?: number;
  scale?: number;
}

export interface ObservationScene {
  day: number;
  title: string;
  settingDescription: string;
  hinglishBrief: string;
  imageUrl?: string;
  svgScene?: {
    roomName: string;
    wallColor: string;
    floorColor: string;
    windowTime: 'day' | 'dusk' | 'night';
    elements: VisualSvgElement[];
  };
  questions: MultipleChoiceQuestion[];
}

export interface LogicCase {
  day: number;
  title: string;
  hinglishBrief: string;
  clues: string[];
  questions: MultipleChoiceQuestion[];
}

export interface PsychologyDayLesson {
  day: number;
  topic: 'Biases' | 'Body Language' | 'Emotions' | 'Persuasion' | 'Active Listening';
  title: string;
  hinglishLesson: string;
  patrickJanePrinciple: string;
  clueNotProofReminder: string;
  scenarioPrompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MemoryPalaceStop {
  locus: string;
  item: string;
  vividLink: string;
}

export interface MemoryDayPlan {
  day: number;
  palaceTheme: string;
  hinglishTip: string;
  wordPairs: Array<{ cue: string; target: string }>;
  palaceStops: MemoryPalaceStop[];
}

export interface DayPlan {
  day: number;
  focusTitle: string;
  memory: MemoryDayPlan;
  observation: ObservationScene;
  logic: LogicCase;
  psychology: PsychologyDayLesson;
  realLifeMission: {
    title: string;
    instruction: string;
    eveningCheckPrompt: string;
  };
  nightJournalPrompt: string;
}

export const SKILL_LABELS: Record<SkillKey, string> = {
  memory: 'Memory',
  speed: 'Thinking Speed',
  observation: 'Observation',
  logic: 'Logic',
  psychology: 'Human Psychology',
};

export function computeMentalistLevel(xp: number, skillRatings: SkillRatings): MentalistLevel {
  const avgSkill =
    (skillRatings.memory +
      skillRatings.speed +
      skillRatings.observation +
      skillRatings.logic +
      skillRatings.psychology) /
    5;
  const combined = xp * 0.04 + avgSkill;
  if (combined >= 130) return 'Mentalist';
  if (combined >= 105) return 'Profiler';
  if (combined >= 85) return 'Tactician';
  if (combined >= 68) return 'Observer';
  if (combined >= 52) return 'Apprentice';
  return 'Beginner';
}

export function getNextDifficulty(current: number, score: number, avgSecPerQuestion: number): number {
  if (score >= 85 && avgSecPerQuestion <= 12) {
    return Math.min(5, current + 1);
  }
  if (score < 55) {
    return Math.max(1, current - 1);
  }
  return current;
}

export function getTodayDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  return getTodayDateKey(dt);
}

export function daysBetweenDateKeys(fromKey: string, toKey: string): number {
  if (!fromKey || !toKey) return 999;
  const [y1, m1, d1] = fromKey.split('-').map(Number);
  const [y2, m2, d2] = toKey.split('-').map(Number);
  const a = Date.UTC(y1, (m1 || 1) - 1, d1 || 1);
  const b = Date.UTC(y2, (m2 || 1) - 1, d2 || 1);
  return Math.round((b - a) / 86400000);
}
