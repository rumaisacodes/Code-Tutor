import { useGetLanguage, useGetProgress, useGetLanguageCurriculum, getGetLanguageQueryKey, getGetProgressQueryKey, getGetLanguageCurriculumQueryKey } from "@workspace/api-client-react";
import { useParams, Link, useLocation } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, BookOpen, Play, ClipboardList, Star, Zap } from "lucide-react";

const LANGUAGE_ICONS: Record<string, string> = {
  python: "🐍",
  javascript: "⚡",
  java: "☕",
  c: "⚙",
  cpp: "🔧",
};

const LEVEL_COLORS: Record<string, string> = {
  beginner: "text-green-400 bg-green-400/10 border-green-400/20",
  intermediate: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  advanced: "text-red-400 bg-red-400/10 border-red-400/20",
};

export function LanguageDetail() {
  const { languageId } = useParams<{ languageId: string }>();
  const [, setLocation] = useLocation();

  const { data: lang, isLoading: langLoading } = useGetLanguage(languageId!, {
    query: { enabled: !!languageId, queryKey: getGetLanguageQueryKey(languageId!) }
  });
  const { data: progress } = useGetProgress(languageId!, {
    query: { enabled: !!languageId, queryKey: getGetProgressQueryKey(languageId!) }
  });
  const { data: curriculum } = useGetLanguageCurriculum(languageId!, {
    query: { enabled: !!languageId, queryKey: getGetLanguageCurriculumQueryKey(languageId!) }
  });

  if (langLoading) {
    return (
      <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (!lang) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Language not found.</p>
        <Link href="/languages"><Button variant="outline" className="mt-4">Back to Languages</Button></Link>
      </div>
    );
  }

  const percent = progress?.percentComplete ?? 0;
  const completedCount = progress?.completedLessons.length ?? 0;
  const hasStarted = completedCount > 0;

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <Link href="/languages">
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" />
          All Languages
        </button>
      </Link>

      {/* Hero */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-start gap-4">
          <div className="text-6xl">{LANGUAGE_ICONS[lang.id] ?? lang.icon}</div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold font-mono mb-1">{lang.name}</h1>
            <p className="text-muted-foreground mb-4">{lang.description}</p>
            {hasStarted ? (
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{completedCount} of {lang.totalLessons} lessons complete</span>
                  <span className="font-medium text-primary">{percent}%</span>
                </div>
                <Progress value={percent} className="h-2" />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{lang.totalLessons} lessons across 3 levels</p>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          className="flex-1 gap-2"
          onClick={() => setLocation(`/languages/${languageId}/learn`)}
          data-testid="btn-start-learning"
        >
          <Play className="h-4 w-4" />
          {hasStarted ? "Continue Learning" : "Start Learning"}
        </Button>
        <Button
          variant="outline"
          className="flex-1 gap-2"
          onClick={() => setLocation(`/languages/${languageId}/assess`)}
          data-testid="btn-take-assessment"
        >
          <ClipboardList className="h-4 w-4" />
          Take Assessment
        </Button>
      </div>

      {/* Curriculum Overview */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold font-mono">Curriculum</h2>
        {curriculum?.levels.map(level => (
          <div key={level.id} className="rounded-xl border border-border bg-card/50 overflow-hidden">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${LEVEL_COLORS[level.name.toLowerCase()] ?? "text-muted-foreground bg-secondary border-border"}`}>
                  {level.name}
                </span>
                <span className="text-sm text-muted-foreground">{level.lessons.length} lessons</span>
              </div>
              <Link href={`/languages/${languageId}/learn?level=${level.name.toLowerCase()}`}>
                <button className="text-xs text-primary hover:underline">View all</button>
              </Link>
            </div>
            <div className="divide-y divide-border/30">
              {level.lessons.slice(0, 3).map((lesson, idx) => {
                const isCompleted = progress?.completedLessons.includes(lesson.id);
                return (
                  <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                    <div className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors cursor-pointer">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isCompleted ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                        {isCompleted ? "✓" : idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{lesson.title}</p>
                        <p className="text-xs text-muted-foreground">{lesson.durationMinutes} min • {lesson.type}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
              {level.lessons.length > 3 && (
                <div className="px-4 py-2 text-xs text-muted-foreground">
                  +{level.lessons.length - 3} more lessons
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
