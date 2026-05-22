import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const progressTable = pgTable("progress", {
  languageId: text("language_id").primaryKey(),
  level: text("level").notNull().default("beginner"),
  completedLessons: text("completed_lessons").array().notNull().default([]),
  totalLessons: integer("total_lessons").notNull().default(0),
  streakDays: integer("streak_days").notNull().default(0),
  lastActivity: timestamp("last_activity"),
});

export const insertProgressSchema = createInsertSchema(progressTable);
export type InsertProgress = z.infer<typeof insertProgressSchema>;
export type Progress = typeof progressTable.$inferSelect;
