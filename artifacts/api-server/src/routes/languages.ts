import { Router, type IRouter } from "express";
import { LANGUAGES, getLanguage, getLesson, ASSESSMENT_QUESTIONS } from "../lib/curriculum";
import {
  GetLanguageParams,
  GetLanguageCurriculumParams,
  GetAssessmentQuestionsParams,
  SubmitAssessmentParams,
  SubmitAssessmentBody,
  GetLessonParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /languages
router.get("/languages", async (_req, res): Promise<void> => {
  const langs = LANGUAGES.map(({ curriculum: _c, ...rest }) => rest);
  res.json(langs);
});

// GET /languages/:languageId
router.get("/languages/:languageId", async (req, res): Promise<void> => {
  const params = GetLanguageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const lang = getLanguage(params.data.languageId);
  if (!lang) {
    res.status(404).json({ error: "Language not found" });
    return;
  }
  const { curriculum: _c, ...rest } = lang;
  res.json(rest);
});

// GET /languages/:languageId/curriculum
router.get("/languages/:languageId/curriculum", async (req, res): Promise<void> => {
  const params = GetLanguageCurriculumParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const lang = getLanguage(params.data.languageId);
  if (!lang) {
    res.status(404).json({ error: "Language not found" });
    return;
  }
  // Strip full content from curriculum lessons for the overview
  const levels = lang.curriculum.map(level => ({
    id: level.id,
    name: level.name,
    order: level.order,
    description: level.description,
    lessons: level.lessons.map(l => ({
      id: l.id,
      title: l.title,
      order: l.order,
      durationMinutes: l.durationMinutes,
      type: l.type,
      description: l.description,
    })),
  }));
  res.json({ languageId: params.data.languageId, levels });
});

// GET /languages/:languageId/assessment
router.get("/languages/:languageId/assessment", async (req, res): Promise<void> => {
  const params = GetAssessmentQuestionsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const questions = ASSESSMENT_QUESTIONS[params.data.languageId];
  if (!questions) {
    res.status(404).json({ error: "Assessment not found for this language" });
    return;
  }
  // Don't expose scores to the client
  const clientQuestions = questions.map(q => ({
    id: q.id,
    question: q.question,
    options: q.options,
  }));
  res.json(clientQuestions);
});

// POST /languages/:languageId/assessment/submit
router.post("/languages/:languageId/assessment/submit", async (req, res): Promise<void> => {
  const params = SubmitAssessmentParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const body = SubmitAssessmentBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const questions = ASSESSMENT_QUESTIONS[params.data.languageId];
  if (!questions) {
    res.status(404).json({ error: "Assessment not found" });
    return;
  }

  let totalScore = 0;
  let maxScore = 0;

  for (const answer of body.data.answers) {
    const question = questions.find(q => q.id === answer.questionId);
    if (question) {
      const selectedScore = question.scores[answer.selectedOption] ?? 0;
      totalScore += selectedScore;
      maxScore += Math.max(...question.scores);
    }
  }

  const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;

  let recommendedLevel: "beginner" | "intermediate" | "advanced";
  let explanation: string;

  if (percentage < 40) {
    recommendedLevel = "beginner";
    explanation = "Starting from the foundations will set you up for lasting success. Beginner level covers all the core concepts you need.";
  } else if (percentage < 75) {
    recommendedLevel = "intermediate";
    explanation = "You have solid basics already. Intermediate level will fill in gaps and introduce more powerful patterns.";
  } else {
    recommendedLevel = "advanced";
    explanation = "Impressive knowledge! Advanced level will challenge you with expert-level concepts and real-world patterns.";
  }

  res.json({
    recommendedLevel,
    score: Math.round(percentage),
    explanation,
  });
});

// GET /lessons/:lessonId
router.get("/lessons/:lessonId", async (req, res): Promise<void> => {
  const params = GetLessonParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const lesson = getLesson(params.data.lessonId);
  if (!lesson) {
    res.status(404).json({ error: "Lesson not found" });
    return;
  }
  res.json(lesson);
});

export default router;
