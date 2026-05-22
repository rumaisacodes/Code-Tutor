import { Router, type IRouter } from "express";
import healthRouter from "./health";
import languagesRouter from "./languages";
import memesRouter from "./memes";
import journalRouter from "./journal";
import progressRouter from "./progress";

const router: IRouter = Router();

router.use(healthRouter);
router.use(languagesRouter);
router.use(memesRouter);
router.use(journalRouter);
router.use(progressRouter);

export default router;
