import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

interface FirebaseAppletConfig {
  projectId?: string;
}

interface SkillRatingsInput {
  memory: number;
  speed: number;
  observation: number;
  logic: number;
  psychology: number;
}

interface CoachReportRequestBody {
  displayName?: string;
  level?: string;
  streak?: number;
  currentDayNumber?: number;
  skillRatings?: SkillRatingsInput;
  recentAttempts?: Array<{
    skill: string;
    score: number;
    timeTakenSec: number;
    difficulty: number;
    dateKey: string;
  }>;
  recentJournalSnippet?: string;
}

const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
let firebaseProjectId = '';
if (fs.existsSync(configPath)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as FirebaseAppletConfig;
    firebaseProjectId = parsed.projectId ?? '';
  } catch {
    firebaseProjectId = '';
  }
}

const adminApp = firebaseProjectId
  ? getApps().length > 0
    ? getApp()
    : initializeApp({ projectId: firebaseProjectId })
  : null;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const app = express();
app.set('trust proxy', true);
app.use(express.json({ limit: '256kb' }));

async function verifyFirebaseUser(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
): Promise<void> {
  if (!adminApp) {
    res.status(500).json({ error: 'Firebase project configuration not available on server.' });
    return;
  }
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing Authorization Bearer token.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    res.status(401).json({ error: 'Empty authentication token.' });
    return;
  }
  try {
    const decoded = await getAuth(adminApp).verifyIdToken(token);
    if (!decoded.email_verified) {
      res.status(403).json({ error: 'Verified email is required.' });
      return;
    }
    (req as express.Request & { uid?: string }).uid = decoded.uid;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired Firebase ID token.' });
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'neurocore' });
});

app.post('/api/coach/weekly-report', verifyFirebaseUser, async (req, res) => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(500).json({
      error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
    });
    return;
  }

  try {
    const body = (req.body ?? {}) as CoachReportRequestBody;
    const displayName = String(body.displayName ?? 'Trainee').slice(0, 80);
    const level = String(body.level ?? 'Beginner').slice(0, 30);
    const streak = Number(body.streak ?? 0);
    const currentDayNumber = Number(body.currentDayNumber ?? 1);
    const ratings = body.skillRatings ?? {
      memory: 50,
      speed: 50,
      observation: 50,
      logic: 50,
      psychology: 50,
    };

    const recentAttempts = Array.isArray(body.recentAttempts)
      ? body.recentAttempts.slice(0, 20).map((a) => ({
          skill: String(a.skill ?? '').slice(0, 24),
          score: Math.max(0, Math.min(100, Number(a.score ?? 0))),
          timeTakenSec: Math.max(0, Math.min(7200, Number(a.timeTakenSec ?? 0))),
          difficulty: Math.max(1, Math.min(5, Number(a.difficulty ?? 1))),
          dateKey: String(a.dateKey ?? '').slice(0, 20),
        }))
      : [];

    const journalSnippet = String(body.recentJournalSnippet ?? '').slice(0, 600);

    const prompt = [
      `Analyze this NeuroCore cognitive training profile and recent session logs:`,
      `User: ${displayName} | Level: ${level} | Day: ${currentDayNumber} | Streak: ${streak} days`,
      `Skill Ratings (0-100): Memory=${ratings.memory}, Speed=${ratings.speed}, Observation=${ratings.observation}, Logic=${ratings.logic}, Human Psychology=${ratings.psychology}`,
      `Recent Attempts: ${JSON.stringify(recentAttempts)}`,
      journalSnippet ? `Recent Night Recall Journal Note: "${journalSnippet}"` : 'No recent journal note logged yet.',
      `Provide a sharp, practical coaching report in simple Hinglish (easy Hindi-English mix, natural and motivating).`,
      `Identify the weakest skill and strongest skill directly from the numbers, explain WHY based on accuracy/speed/attempts, give 3 concrete focus actions for the next 7 days, and 1 specific real-world mentalist observation/psychology drill.`,
      `Remember: reinforce that body language gives clues (ishare), never 100% proof — always look for baseline + cluster + context.`,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction:
        'You are the NeuroCore Cognitive & Mentalist Coach. Speak in crisp, practical, encouraging Hinglish (natural English + simple Hindi words like "aaj", "dhyan do", "tez", "practice", "clues"). Be analytical, concrete, and concise. Never invent fake numbers—use only the stats provided.',
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            weakestSkill: {
              type: 'string',
              description: 'Name of the weakest skill (Memory, Speed, Observation, Logic, or Psychology).',
            },
            strongestSkill: {
              type: 'string',
              description: 'Name of the strongest skill (Memory, Speed, Observation, Logic, or Psychology).',
            },
            summary: {
              type: 'string',
              description: '2-3 paragraph Hinglish cognitive diagnosis of strengths, speed vs accuracy, and blind spots.',
            },
            focusPlan: {
              type: 'array',
              items: { type: 'string' },
              description: '3 to 4 concrete, actionable next-week focus steps in simple Hinglish.',
            },
            drillRecommendation: {
              type: 'string',
              description: 'One specific real-life mentalist observation & psychology drill for this week.',
            },
          },
          required: ['weakestSkill', 'strongestSkill', 'summary', 'focusPlan', 'drillRecommendation'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'Empty response from AI coach model.' });
      return;
    }

    const parsed = JSON.parse(rawText) as {
      weakestSkill: string;
      strongestSkill: string;
      summary: string;
      focusPlan: string[];
      drillRecommendation: string;
    };

    res.json({
      weakestSkill: String(parsed.weakestSkill || 'Observation').slice(0, 40),
      strongestSkill: String(parsed.strongestSkill || 'Memory').slice(0, 40),
      summary: String(parsed.summary || '').slice(0, 2400),
      focusPlan: Array.isArray(parsed.focusPlan)
        ? parsed.focusPlan.slice(0, 5).map((item) => String(item).slice(0, 280))
        : ['Focus on daily observation drills.'],
      drillRecommendation: String(parsed.drillRecommendation || '').slice(0, 950),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate AI coach report.';
    console.error('AI Coach Error:', message);
    res.status(500).json({ error: message });
  }
});

async function startServer(): Promise<void> {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`NeuroCore server listening on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start NeuroCore server:', err);
  process.exit(1);
});
