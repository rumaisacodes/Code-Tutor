import { Router, type IRouter } from "express";
import { db, journalEntriesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  CreateJournalEntryBody,
  GetJournalEntryParams,
  UpdateJournalEntryParams,
  UpdateJournalEntryBody,
  DeleteJournalEntryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /journal
router.get("/journal", async (_req, res): Promise<void> => {
  const entries = await db
    .select()
    .from(journalEntriesTable)
    .orderBy(desc(journalEntriesTable.createdAt));
  res.json(entries);
});

// POST /journal
router.post("/journal", async (req, res): Promise<void> => {
  const body = CreateJournalEntryBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const [entry] = await db
    .insert(journalEntriesTable)
    .values({
      title: body.data.title,
      content: body.data.content ?? "",
      type: body.data.type,
      tags: body.data.tags ?? [],
      languageId: body.data.languageId ?? null,
      completed: body.data.completed ?? false,
    })
    .returning();

  res.status(201).json(entry);
});

// GET /journal/:entryId
router.get("/journal/:entryId", async (req, res): Promise<void> => {
  const params = GetJournalEntryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [entry] = await db
    .select()
    .from(journalEntriesTable)
    .where(eq(journalEntriesTable.id, params.data.entryId));

  if (!entry) {
    res.status(404).json({ error: "Journal entry not found" });
    return;
  }

  res.json(entry);
});

// PATCH /journal/:entryId
router.patch("/journal/:entryId", async (req, res): Promise<void> => {
  const params = UpdateJournalEntryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = UpdateJournalEntryBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const updateData: Record<string, unknown> = {
    updatedAt: new Date(),
  };

  if (body.data.title !== undefined) updateData.title = body.data.title;
  if (body.data.content !== undefined) updateData.content = body.data.content;
  if (body.data.type !== undefined) updateData.type = body.data.type;
  if (body.data.tags !== undefined) updateData.tags = body.data.tags;
  if (body.data.languageId !== undefined) updateData.languageId = body.data.languageId;
  if (body.data.completed !== undefined) updateData.completed = body.data.completed;

  const [entry] = await db
    .update(journalEntriesTable)
    .set(updateData)
    .where(eq(journalEntriesTable.id, params.data.entryId))
    .returning();

  if (!entry) {
    res.status(404).json({ error: "Journal entry not found" });
    return;
  }

  res.json(entry);
});

// DELETE /journal/:entryId
router.delete("/journal/:entryId", async (req, res): Promise<void> => {
  const params = DeleteJournalEntryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [deleted] = await db
    .delete(journalEntriesTable)
    .where(eq(journalEntriesTable.id, params.data.entryId))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Journal entry not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
