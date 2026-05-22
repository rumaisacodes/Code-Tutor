import { useState } from "react";
import { useGetAssessmentQuestions, getGetAssessmentQuestionsQueryKey, useSubmitAssessment } from "@workspace/api-client-react";
import { useParams, useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const LANGUAGE_NAMES: Record<string, string> = {
  python: "Python",
  javascript: "JavaScript",
  java: "Java",
  c: "C",
  cpp: "C++",
};

const LEVEL_COLORS: Record<string, string> = {
  beginner: "text-green-400",
  intermediate: "text-yellow-400",
  advanced: "text-red-400",
};

const LEVEL_DESCRIPTIONS: Record<string, string> = {
  beginner: "Start from the fundamentals and build a solid foundation.",
  intermediate: "Skip the basics and dive into more powerful patterns.",
  advanced: "Challenge yourself with expert-level concepts.",
};

export function Assessment() {
  const { languageId } = useParams<{ languageId: string }>();
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ recommendedLevel: string; score: number; explanation: string } | null>(null);

  const { data: questions, isLoading } = useGetAssessmentQuestions(languageId!, {
    query: { enabled: !!languageId, queryKey: getGetAssessmentQuestionsQueryKey(languageId!) }
  });

  const submitMutation = useSubmitAssessment();

  const langName = LANGUAGE_NAMES[languageId ?? ""] ?? languageId;
  const totalQuestions = questions?.length ?? 0;
  const currentQuestion = questions?.[currentIndex];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const progress = totalQuestions > 0 ? ((currentIndex + (selectedOption !== undefined ? 1 : 0)) / totalQuestions) * 100 : 0;

  const handleSelect = (optionIndex: number) => {
    if (!currentQuestion) return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Submit
      const answersArr = Object.entries(answers).map(([questionId, selectedOption]) => ({
        questionId,
        selectedOption,
      }));
      submitMutation.mutate(
        { languageId: languageId!, data: { answers: answersArr } },
        { onSuccess: (res) => setResult(res) }
      );
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-2 w-full rounded-full" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (result) {
    return (
      <div className="p-4 md:p-8 max-w-2xl mx-auto">
        <div className="rounded-xl border border-border bg-card p-8 text-center space-y-6">
          <CheckCircle2 className="h-16 w-16 text-primary mx-auto" />
          <div>
            <h2 className="text-2xl font-bold font-mono mb-2">Assessment Complete</h2>
            <p className="text-muted-foreground">You scored {result.score}% on the {langName} assessment.</p>
          </div>

          <div className="rounded-lg border border-border bg-background p-6">
            <p className="text-sm text-muted-foreground mb-2">Recommended level</p>
            <p className={`text-3xl font-bold font-mono capitalize mb-3 ${LEVEL_COLORS[result.recommendedLevel] ?? "text-primary"}`}>
              {result.recommendedLevel}
            </p>
            <p className="text-sm text-muted-foreground">
              {LEVEL_DESCRIPTIONS[result.recommendedLevel] ?? result.explanation}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              className="flex-1"
              onClick={() => setLocation(`/languages/${languageId}/learn?level=${result.recommendedLevel}`)}
              data-testid="btn-start-recommended-level"
            >
              Start {result.recommendedLevel.charAt(0).toUpperCase() + result.recommendedLevel.slice(1)} Level
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setLocation(`/languages/${languageId}`)}
            >
              Back to {langName}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href={`/languages/${languageId}`}>
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </Link>
      </div>

      <div>
        <h1 className="text-xl font-bold font-mono mb-1">{langName} Skill Assessment</h1>
        <p className="text-sm text-muted-foreground">
          Question {currentIndex + 1} of {totalQuestions}
        </p>
      </div>

      {/* Progress */}
      <Progress value={((currentIndex) / totalQuestions) * 100} className="h-1.5" />

      {/* Question */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-5">
        <p className="text-lg font-medium leading-relaxed">{currentQuestion.question}</p>

        <div className="space-y-2.5">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              data-testid={`option-${idx}`}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-4 rounded-lg border transition-all text-sm ${
                selectedOption === idx
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-secondary/30 text-muted-foreground hover:border-border hover:bg-secondary/50 hover:text-foreground"
              }`}
            >
              <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mr-3 shrink-0 ${selectedOption === idx ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                {String.fromCharCode(65 + idx)}
              </span>
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Nav */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button
          onClick={handleNext}
          disabled={selectedOption === undefined || submitMutation.isPending}
          className="gap-2"
          data-testid="btn-next-question"
        >
          {submitMutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : currentIndex === totalQuestions - 1 ? (
            <>Submit <CheckCircle2 className="h-4 w-4" /></>
          ) : (
            <>Next <ArrowRight className="h-4 w-4" /></>
          )}
        </Button>
      </div>
    </div>
  );
}
