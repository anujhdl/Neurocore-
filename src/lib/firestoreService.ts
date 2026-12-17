import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  type AttemptType,
  type CoachReport,
  type DailySession,
  type ModuleKey,
  type SkillKey,
  type SkillRatings,
  type SpacedReviewItem,
  type TrainingAttempt,
  type UserProfile,
  addDaysToDateKey,
  computeMentalistLevel,
  daysBetweenDateKeys,
  getNextDifficulty,
  getTodayDateKey,
} from '../types/neurocore';
import { OperationType, db, handleFirestoreError } from './firebase';

const CORE_MODULES: ModuleKey[] = ['memory', 'speed', 'observation', 'logic', 'psychology'];

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

export async function ensureUserProfile(user: User): Promise<UserProfile> {
  const path = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }

    const initialProfile: UserProfile = {
      uid: user.uid,
      displayName: (user.displayName || 'Trainee').slice(0, 120),
      email: (user.email || '').slice(0, 200),
      photoURL: (user.photoURL || '').slice(0, 500),
      level: 'Beginner',
      xp: 0,
      streak: 0,
      longestStreak: 0,
      lastCompletedDate: '',
      baselineCompleted: false,
      lastWeeklyRetestDate: '',
      currentDayNumber: 1,
      skillRatings: {
        memory: 40,
        speed: 40,
        observation: 40,
        logic: 40,
        psychology: 40,
      },
      difficultyLevels: {
        memory: 1,
        speed: 1,
        observation: 1,
        logic: 1,
        psychology: 1,
      },
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(userRef, initialProfile);
    const createdSnap = await getDoc(userRef);
    return (createdSnap.data() as UserProfile) ?? initialProfile;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function ensureDailySession(
  userId: string,
  dateKey: string,
  dayNumber: number,
  missionText: string,
): Promise<DailySession> {
  const path = `users/${userId}/dailySessions/${dateKey}`;
  const sessionRef = doc(db, 'users', userId, 'dailySessions', dateKey);
  try {
    const snap = await getDoc(sessionRef);
    if (snap.exists()) {
      return snap.data() as DailySession;
    }
    const newSession: DailySession = {
      userId,
      dateKey,
      dayNumber: clamp(dayNumber, 1, 3650),
      completedModules: [],
      psychologyDone: false,
      dayCompleted: false,
      missionText: missionText.slice(0, 500),
      missionNote: '',
      missionDone: false,
      journalRecalledEvents: '',
      journalObservationDetail: '',
      journalClarityRating: 3,
      journalDone: false,
      totalScore: 0,
      totalTimeSec: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(sessionRef, newSession);
    const createdSnap = await getDoc(sessionRef);
    return (createdSnap.data() as DailySession) ?? newSession;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

function toMillis(ts: unknown): number {
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as { toMillis: () => number }).toMillis === 'function') {
    return (ts as { toMillis: () => number }).toMillis();
  }
  return 0;
}

export async function fetchUserAttempts(userId: string, maxItems = 120): Promise<TrainingAttempt[]> {
  const path = `users/${userId}/attempts`;
  try {
    const q = query(
      collection(db, 'users', userId, 'attempts'),
      where('userId', '==', userId),
      limit(maxItems),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as TrainingAttempt) }))
      .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchDailySessionsHistory(userId: string, maxItems = 60): Promise<DailySession[]> {
  const path = `users/${userId}/dailySessions`;
  try {
    const q = query(
      collection(db, 'users', userId, 'dailySessions'),
      where('userId', '==', userId),
      limit(maxItems),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as DailySession)
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchSpacedReviewQueue(userId: string, maxItems = 60): Promise<SpacedReviewItem[]> {
  const path = `users/${userId}/reviewItems`;
  try {
    const q = query(
      collection(db, 'users', userId, 'reviewItems'),
      where('userId', '==', userId),
      limit(maxItems),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as SpacedReviewItem) }))
      .sort((a, b) => a.nextReviewDate.localeCompare(b.nextReviewDate));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchCoachReports(userId: string, maxItems = 10): Promise<CoachReport[]> {
  const path = `users/${userId}/coachReports`;
  try {
    const q = query(
      collection(db, 'users', userId, 'coachReports'),
      where('userId', '==', userId),
      limit(maxItems),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as CoachReport) }))
      .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function recordModuleAttempt(params: {
  profile: UserProfile;
  session: DailySession;
  skill: SkillKey;
  moduleId: string;
  attemptType: AttemptType;
  score: number;
  correctCount: number;
  totalQuestions: number;
  timeTakenSec: number;
  wrongItemIds: string[];
  details: string;
}): Promise<{
  updatedProfile: UserProfile;
  updatedSession: DailySession;
  streakIncremented: boolean;
}> {
  const {
    profile,
    session,
    skill,
    moduleId,
    attemptType,
    score,
    correctCount,
    totalQuestions,
    timeTakenSec,
    wrongItemIds,
    details,
  } = params;
  const userId = profile.uid;
  const dateKey = session.dateKey;
  const safeScore = clamp(score, 0, 100);
  const safeTime = clamp(timeTakenSec, 1, 7200);
  const difficulty = profile.difficultyLevels[skill] ?? 1;
  const attemptId = `${dateKey}_${skill}_${Date.now()}`.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 120);

  const attemptPath = `users/${userId}/attempts/${attemptId}`;
  try {
    const attemptDoc: TrainingAttempt = {
      userId,
      dateKey,
      dayNumber: session.dayNumber,
      attemptType,
      skill,
      moduleId: moduleId.slice(0, 100),
      score: safeScore,
      correctCount: clamp(correctCount, 0, 200),
      totalQuestions: clamp(totalQuestions, 1, 200),
      timeTakenSec: safeTime,
      difficulty,
      wrongItemIds: wrongItemIds.slice(0, 30).map((w) => w.slice(0, 100)),
      details: details.slice(0, 1000),
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', userId, 'attempts', attemptId), attemptDoc);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, attemptPath);
  }

  // Update DailySession completion & COMPULSORY psychology streak gate
  const completedSet = new Set<ModuleKey>(session.completedModules);
  if (attemptType === 'daily_module') {
    completedSet.add(skill);
  }
  const completedModules = Array.from(completedSet).slice(0, 10);
  const psychologyDone = session.psychologyDone || (attemptType === 'daily_module' && skill === 'psychology');

  // Day is complete ONLY when Psychology is done AND all 5 core modules (Memory, Speed, Observation, Logic, Psychology) are completed!
  const allCoreDone = CORE_MODULES.every((m) => completedSet.has(m));
  const dayCompleted = psychologyDone && allCoreDone;

  const prevCount = session.completedModules.length;
  const newAvgScore =
    completedModules.length > 0
      ? clamp(
          (session.totalScore * prevCount + safeScore) / Math.max(1, prevCount + (completedSet.size > prevCount ? 1 : 0)),
          0,
          100,
        )
      : safeScore;

  const sessionPath = `users/${userId}/dailySessions/${dateKey}`;
  try {
    await updateDoc(doc(db, 'users', userId, 'dailySessions', dateKey), {
      completedModules,
      psychologyDone,
      dayCompleted,
      totalScore: newAvgScore,
      totalTimeSec: clamp(session.totalTimeSec + safeTime, 0, 14400),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, sessionPath);
  }

  // Update adaptive skill rating, difficulty, XP, level, and streak
  const oldRating = profile.skillRatings[skill] ?? 40;
  const newRating = clamp(oldRating * 0.7 + safeScore * 0.3, 10, 100);
  const newSkillRatings: SkillRatings = {
    ...profile.skillRatings,
    [skill]: newRating,
  };
  const avgSecPerQ = safeTime / Math.max(1, totalQuestions);
  const newDifficulty = getNextDifficulty(difficulty, safeScore, avgSecPerQ);
  const newDifficulties = {
    ...profile.difficultyLevels,
    [skill]: newDifficulty,
  };

  let newStreak = profile.streak;
  let newLongest = profile.longestStreak;
  let newLastCompletedDate = profile.lastCompletedDate;
  let newDayNumber = profile.currentDayNumber;
  let streakIncremented = false;

  if (dayCompleted && profile.lastCompletedDate !== dateKey) {
    const gap = daysBetweenDateKeys(profile.lastCompletedDate, dateKey);
    newStreak = gap === 1 ? profile.streak + 1 : 1;
    newLongest = Math.max(profile.longestStreak, newStreak);
    newLastCompletedDate = dateKey;
    newDayNumber = Math.min(3650, profile.currentDayNumber + 1);
    streakIncremented = true;
  }

  const gainedXp = Math.max(15, Math.round(safeScore * 0.6 + (dayCompleted && streakIncremented ? 50 : 0)));
  const newXp = profile.xp + gainedXp;
  const newLevel = computeMentalistLevel(newXp, newSkillRatings);

  const userPath = `users/${userId}`;
  try {
    await updateDoc(doc(db, 'users', userId), {
      skillRatings: newSkillRatings,
      difficultyLevels: newDifficulties,
      xp: newXp,
      level: newLevel,
      streak: newStreak,
      longestStreak: newLongest,
      lastCompletedDate: newLastCompletedDate,
      currentDayNumber: newDayNumber,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, userPath);
  }

  const updatedSession: DailySession = {
    ...session,
    completedModules,
    psychologyDone,
    dayCompleted,
    totalScore: newAvgScore,
    totalTimeSec: clamp(session.totalTimeSec + safeTime, 0, 14400),
  };

  const updatedProfile: UserProfile = {
    ...profile,
    skillRatings: newSkillRatings,
    difficultyLevels: newDifficulties,
    xp: newXp,
    level: newLevel,
    streak: newStreak,
    longestStreak: newLongest,
    lastCompletedDate: newLastCompletedDate,
    currentDayNumber: newDayNumber,
  };

  return { updatedProfile, updatedSession, streakIncremented };
}

export async function saveBaselineOrRetest(params: {
  profile: UserProfile;
  isWeeklyRetest: boolean;
  skillScores: SkillRatings;
  totalCorrect: number;
  totalQuestions: number;
  timeTakenSec: number;
}): Promise<UserProfile> {
  const { profile, isWeeklyRetest, skillScores, totalCorrect, totalQuestions, timeTakenSec } = params;
  const userId = profile.uid;
  const dateKey = getTodayDateKey();
  const overallScore = clamp(
    (skillScores.memory +
      skillScores.speed +
      skillScores.observation +
      skillScores.logic +
      skillScores.psychology) /
      5,
    0,
    100,
  );

  const attemptId = `${dateKey}_${isWeeklyRetest ? 'retest' : 'baseline'}_${Date.now()}`;
  const attemptPath = `users/${userId}/attempts/${attemptId}`;
  try {
    await setDoc(doc(db, 'users', userId, 'attempts', attemptId), {
      userId,
      dateKey,
      dayNumber: profile.currentDayNumber,
      attemptType: isWeeklyRetest ? 'weekly_retest' : 'baseline',
      skill: 'baseline',
      moduleId: isWeeklyRetest ? 'weekly_retest_v1' : 'initial_baseline_v1',
      score: overallScore,
      correctCount: clamp(totalCorrect, 0, 200),
      totalQuestions: clamp(totalQuestions, 1, 200),
      timeTakenSec: clamp(timeTakenSec, 1, 7200),
      difficulty: 2,
      wrongItemIds: [],
      details: `M:${skillScores.memory} S:${skillScores.speed} O:${skillScores.observation} L:${skillScores.logic} P:${skillScores.psychology}`.slice(
        0,
        1000,
      ),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, attemptPath);
  }

  const newDifficulties = {
    memory: skillScores.memory >= 80 ? 3 : skillScores.memory >= 60 ? 2 : 1,
    speed: skillScores.speed >= 80 ? 3 : skillScores.speed >= 60 ? 2 : 1,
    observation: skillScores.observation >= 80 ? 3 : skillScores.observation >= 60 ? 2 : 1,
    logic: skillScores.logic >= 80 ? 3 : skillScores.logic >= 60 ? 2 : 1,
    psychology: skillScores.psychology >= 80 ? 3 : skillScores.psychology >= 60 ? 2 : 1,
  };

  const newXp = profile.xp + (isWeeklyRetest ? 80 : 100);
  const newLevel = computeMentalistLevel(newXp, skillScores);

  const userPath = `users/${userId}`;
  try {
    await updateDoc(doc(db, 'users', userId), {
      baselineCompleted: true,
      lastWeeklyRetestDate: dateKey,
      skillRatings: skillScores,
      difficultyLevels: newDifficulties,
      xp: newXp,
      level: newLevel,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, userPath);
  }

  return {
    ...profile,
    baselineCompleted: true,
    lastWeeklyRetestDate: dateKey,
    skillRatings: skillScores,
    difficultyLevels: newDifficulties,
    xp: newXp,
    level: newLevel,
  };
}

export async function saveRealLifeMission(
  userId: string,
  session: DailySession,
  missionNote: string,
): Promise<DailySession> {
  const completedSet = new Set<ModuleKey>(session.completedModules);
  completedSet.add('mission');
  const completedModules = Array.from(completedSet).slice(0, 10);
  const path = `users/${userId}/dailySessions/${session.dateKey}`;
  try {
    await updateDoc(doc(db, 'users', userId, 'dailySessions', session.dateKey), {
      completedModules,
      missionNote: missionNote.trim().slice(0, 1500),
      missionDone: true,
      updatedAt: serverTimestamp(),
    });
    return {
      ...session,
      completedModules,
      missionNote: missionNote.trim().slice(0, 1500),
      missionDone: true,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function saveNightJournal(
  userId: string,
  session: DailySession,
  recalledEvents: string,
  observationDetail: string,
  clarityRating: number,
): Promise<DailySession> {
  const completedSet = new Set<ModuleKey>(session.completedModules);
  completedSet.add('journal');
  const completedModules = Array.from(completedSet).slice(0, 10);
  const safeClarity = clamp(clarityRating, 1, 5);
  const path = `users/${userId}/dailySessions/${session.dateKey}`;
  try {
    await updateDoc(doc(db, 'users', userId, 'dailySessions', session.dateKey), {
      completedModules,
      journalRecalledEvents: recalledEvents.trim().slice(0, 3000),
      journalObservationDetail: observationDetail.trim().slice(0, 1500),
      journalClarityRating: safeClarity,
      journalDone: true,
      updatedAt: serverTimestamp(),
    });
    return {
      ...session,
      completedModules,
      journalRecalledEvents: recalledEvents.trim().slice(0, 3000),
      journalObservationDetail: observationDetail.trim().slice(0, 1500),
      journalClarityRating: safeClarity,
      journalDone: true,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function enqueueSpacedReviewItem(params: {
  userId: string;
  itemId: string;
  category: 'psychology_lesson' | 'wrong_answer' | 'memory_card';
  title: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  dueInDays: number;
}): Promise<void> {
  const safeId = params.itemId.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 100);
  const path = `users/${params.userId}/reviewItems/${safeId}`;
  const ref = doc(db, 'users', params.userId, 'reviewItems', safeId);
  try {
    const existing = await getDoc(ref);
    const today = getTodayDateKey();
    const nextReviewDate = addDaysToDateKey(today, Math.max(0, params.dueInDays));
    if (existing.exists()) {
      await updateDoc(ref, {
        intervalDays: Math.max(0, params.dueInDays),
        nextReviewDate,
        lastResult: 'pending',
        updatedAt: serverTimestamp(),
      });
      return;
    }

    const cleanOptions = params.options.slice(0, 6).map((o) => o.slice(0, 300));
    const safeCorrectIndex = Math.max(0, Math.min(cleanOptions.length - 1, params.correctIndex));
    await setDoc(ref, {
      userId: params.userId,
      itemId: safeId,
      category: params.category,
      title: params.title.slice(0, 200),
      prompt: params.prompt.slice(0, 1000),
      options: cleanOptions,
      correctIndex: safeCorrectIndex,
      explanation: params.explanation.slice(0, 1200),
      intervalDays: Math.max(0, params.dueInDays),
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate,
      lastResult: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function gradeSpacedReviewItem(
  userId: string,
  item: SpacedReviewItem,
  wasCorrect: boolean,
): Promise<SpacedReviewItem> {
  const today = getTodayDateKey();
  let nextInterval = 1;
  let nextReps = item.repetitions;
  let nextEase = item.easeFactor;

  if (wasCorrect) {
    nextReps += 1;
    if (nextReps === 1) nextInterval = 1;
    else if (nextReps === 2) nextInterval = 3;
    else nextInterval = Math.min(90, Math.round(Math.max(1, item.intervalDays) * nextEase));
    nextEase = Math.min(3.5, Number((nextEase + 0.1).toFixed(2)));
  } else {
    nextReps = 0;
    nextInterval = 1;
    nextEase = Math.max(1.3, Number((nextEase - 0.2).toFixed(2)));
  }

  const nextReviewDate = addDaysToDateKey(today, nextInterval);
  const path = `users/${userId}/reviewItems/${item.itemId}`;
  try {
    await updateDoc(doc(db, 'users', userId, 'reviewItems', item.itemId), {
      intervalDays: nextInterval,
      easeFactor: nextEase,
      repetitions: nextReps,
      nextReviewDate,
      lastResult: wasCorrect ? 'correct' : 'wrong',
      updatedAt: serverTimestamp(),
    });
    return {
      ...item,
      intervalDays: nextInterval,
      easeFactor: nextEase,
      repetitions: nextReps,
      nextReviewDate,
      lastResult: wasCorrect ? 'correct' : 'wrong',
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function saveCoachReport(
  userId: string,
  report: Omit<CoachReport, 'id' | 'userId' | 'createdAt'>,
): Promise<CoachReport> {
  const reportId = `coach_${Date.now()}`.replace(/[^a-zA-Z0-9_\-]/g, '_');
  const path = `users/${userId}/coachReports/${reportId}`;
  const docData: CoachReport = {
    userId,
    weekKey: report.weekKey.slice(0, 30),
    weakestSkill: report.weakestSkill.slice(0, 40),
    strongestSkill: report.strongestSkill.slice(0, 40),
    summary: report.summary.slice(0, 2500),
    focusPlan: report.focusPlan.slice(0, 6).map((f) => f.slice(0, 300)),
    drillRecommendation: report.drillRecommendation.slice(0, 1000),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'users', userId, 'coachReports', reportId), docData);
    return { id: reportId, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}
