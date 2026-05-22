import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const memesTable = pgTable("memes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull().default("general"),
  likes: integer("likes").notNull().default(0),
  tags: text("tags").array().notNull().default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertMemeSchema = createInsertSchema(memesTable).omit({ id: true, createdAt: true });
export type InsertMeme = z.infer<typeof insertMemeSchema>;
export type Meme = typeof memesTable.$inferSelect;
