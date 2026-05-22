import { Router, type IRouter } from "express";
import { db, memesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  ListMemesQueryParams,
  GetMemeParams,
  LikeMemeParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /memes
router.get("/memes", async (req, res): Promise<void> => {
  const query = ListMemesQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const page = query.data.page ?? 1;
  const limit = query.data.limit ?? 10;
  const offset = (page - 1) * limit;

  const allMemes = await db
    .select()
    .from(memesTable)
    .orderBy(desc(memesTable.createdAt));

  const total = allMemes.length;
  const memes = allMemes.slice(offset, offset + limit);

  res.json({ memes, total, page, limit });
});

// GET /memes/:memeId
router.get("/memes/:memeId", async (req, res): Promise<void> => {
  const params = GetMemeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [meme] = await db
    .select()
    .from(memesTable)
    .where(eq(memesTable.id, params.data.memeId));

  if (!meme) {
    res.status(404).json({ error: "Meme not found" });
    return;
  }

  res.json(meme);
});

// POST /memes/:memeId/like
router.post("/memes/:memeId/like", async (req, res): Promise<void> => {
  const params = LikeMemeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [existing] = await db
    .select()
    .from(memesTable)
    .where(eq(memesTable.id, params.data.memeId));

  if (!existing) {
    res.status(404).json({ error: "Meme not found" });
    return;
  }

  const [updated] = await db
    .update(memesTable)
    .set({ likes: existing.likes + 1 })
    .where(eq(memesTable.id, params.data.memeId))
    .returning();

  res.json(updated);
});

export default router;
