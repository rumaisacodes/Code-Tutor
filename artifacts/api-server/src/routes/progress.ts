import { Router, type IRouter } from "express";
import { db, progressTable, journalEntriesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  GetProgressParams,
  CompleteLessonParams,
} from "@workspace/api-zod";
import { getLanguage, LANGUAGES } from "../lib/curriculum";

const router: IRouter = Router();

// GET /progress
router.get("/progress", async (_req, res): Promise<void> => {
  const records = await db.select().from(progressTable);

  // If no records yet, return empty progress for all languages
  if (records.length === 0) {
    const empty = LANGUAGES.map(lang => ({
      languageId: lang.id,
      level: "beginner" as const,
      completedLessons: [],
      totalLessons: lang.totalLessons,
      percentComplete: 0,
      streakDays: 0,
      lastActivity: null,
    }));
    res.json(empty);
    return;
  }

  const result = records.map(r => {
    const lang = getLanguage(r.languageId);
    const totalLessons = lang?.totalLessons ?? r.totalLessons;
    const completed = r.completedLessons.length;
    const percentComplete = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
    return {
      languageId: r.languageId,
      level: r.level as "beginner" | "intermediate" | "advanced",
      completedLessons: r.completedLessons,
      totalLessons,
      percentComplete,
      streakDays: r.streakDays,
      lastActivity: r.lastActivity?.toISOString() ?? null,
    };
  });

  res.json(result);
});

// GET /progress/:languageId
router.get("/progress/:languageId", async (req, res): Promise<void> => {
  const params = GetProgressParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [record] = await db
    .select()
    .from(progressTable)
    .where(eq(progressTable.languageId, params.data.languageId));

  const lang = getLanguage(params.data.languageId);
  if (!lang) {
    res.status(404).json({ error: "Language not found" });
    return;
  }

  if (!record) {
    res.json({
      languageId: params.data.languageId,
      level: "beginner",
      completedLessons: [],
      totalLessons: lang.totalLessons,
      percentComplete: 0,
      streakDays: 0,
      lastActivity: null,
    });
    return;
  }

  const completed = record.completedLessons.length;
  const percentComplete = lang.totalLessons > 0 ? Math.round((completed / lang.totalLessons) * 100) : 0;

  res.json({
    languageId: record.languageId,
    level: record.level,
    completedLessons: record.completedLessons,
    totalLessons: lang.totalLessons,
    percentComplete,
    streakDays: record.streakDays,
    lastActivity: record.lastActivity?.toISOString() ?? null,
  });
});

// POST /progress/:languageId/lessons/:lessonId/complete
router.post("/progress/:languageId/lessons/:lessonId/complete", async (req, res): Promise<void> => {
  const params = CompleteLessonParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { languageId, lessonId } = params.data;
  const lang = getLanguage(languageId);
  if (!lang) {
    res.status(404).json({ error: "Language not found" });
    return;
  }

  const [existing] = await db
    .select()
    .from(progressTable)
    .where(eq(progressTable.languageId, languageId));

  const now = new Date();

  if (!existing) {
    const [created] = await db
      .insert(progressTable)
      .values({
        languageId,
        level: "beginner",
        completedLessons: [lessonId],
        totalLessons: lang.totalLessons,
        streakDays: 1,
        lastActivity: now,
      })
      .returning();

    res.json({
      languageId: created.languageId,
      level: created.level,
      completedLessons: created.completedLessons,
      totalLessons: lang.totalLessons,
      percentComplete: Math.round((1 / lang.totalLessons) * 100),
      streakDays: created.streakDays,
      lastActivity: created.lastActivity?.toISOString() ?? null,
    });
    return;
  }

  // Add lesson if not already completed
  const completedSet = new Set(existing.completedLessons);
  completedSet.add(lessonId);
  const newCompleted = Array.from(completedSet);

  // Update streak
  let streakDays = existing.streakDays;
  if (existing.lastActivity) {
    const lastDate = new Date(existing.lastActivity);
    const diffMs = now.getTime() - lastDate.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      streakDays += 1;
    } else if (diffDays > 1) {
      streakDays = 1;
    }
  }

  const [updated] = await db
    .update(progressTable)
    .set({
      completedLessons: newCompleted,
      totalLessons: lang.totalLessons,
      streakDays,
      lastActivity: now,
    })
    .where(eq(progressTable.languageId, languageId))
    .returning();

  const percentComplete = Math.round((newCompleted.length / lang.totalLessons) * 100);

  res.json({
    languageId: updated.languageId,
    level: updated.level,
    completedLessons: updated.completedLessons,
    totalLessons: lang.totalLessons,
    percentComplete,
    streakDays: updated.streakDays,
    lastActivity: updated.lastActivity?.toISOString() ?? null,
  });
});

// GET /stats
router.get("/stats", async (_req, res): Promise<void> => {
  const progressRecords = await db.select().from(progressTable);
  const journalEntries = await db.select().from(journalEntriesTable);

  const totalLessonsCompleted = progressRecords.reduce(
    (sum, r) => sum + r.completedLessons.length,
    0
  );

  const activeLanguages = progressRecords
    .filter(r => r.completedLessons.length > 0)
    .map(r => r.languageId);

  // Build last 7 days of activity
  const weeklyActivity = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    weeklyActivity.push({ date: dateStr, lessonsCompleted: 0 });
  }

  res.json({
    totalLessonsCompleted,
    totalLanguages: LANGUAGES.length,
    totalJournalEntries: journalEntries.length,
    activeLanguages,
    weeklyActivity,
  });
});

export default router;
