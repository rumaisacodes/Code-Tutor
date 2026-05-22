import { useGetLanguageCurriculum, useGetProgress, getGetLanguageCurriculumQueryKey, getGetProgressQueryKey } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock, CheckCircle2, Lock, BookOpen, Code2, ClipboardCheck, Wrench } from "lucide-react";

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  concept: BookOpen,
  exercise: Code2,
  quiz: ClipboardCheck,
  project: Wrench,
};

const LEVEL_COLORS: Record<string, string> = {
  beginner: "border-green-500/30 bg-green-500/5",
  intermediate: "border-yellow-500/30 bg-yellow-500/5",
  advanced: "border-red-500/30 bg-red-500/5",
};

const LEVEL_LABEL_COLORS: Record<string, string> = {
  beginner: "text-green-400 bg-green-400/10",
  intermediate: "text-yellow-400 bg-yellow-400/10",
  advanced: "text-red-400 bg-red-400/10",
};

const LANGUAGE_NAMES: Record<string, string> = {
  python: "Python",
  javascript: "JavaScript",
  java: "Java",
  c: "C",
  cpp: "C++",
};

export function Curriculum() {
  const { languageId } = useParams<{ languageId: string }>();

  const { data: curriculum, isLoading } = useGetLanguageCurriculum(languageId!, {
    query: { enabled: !!languageId, queryKey: getGetLanguageCurriculumQueryKey(languageId!) }
  });
  const { data: progress } = useGetProgress(languageId!, {
    query: { enabled: !!languageId, queryKey: getGetProgressQueryKey(languageId!) }
  });

  const completedSet = new Set(progress?.completedLessons ?? []);
  const langName = LANGUAGE_NAMES[languageId ?? ""] ?? languageId;

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-8 w-48" />
        {Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/languages/${languageId}`}>
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            {langName}
          </button>
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold font-mono mb-1">{langName} Curriculum</h1>
        <p className="text-sm text-muted-foreground">
          {progress?.completedLessons.length ?? 0} of {curriculum?.levels.reduce((s, l) => s + l.lessons.length, 0) ?? 0} lessons complete
        </p>
      </div>

      <div className="space-y-4">
        {curriculum?.levels.map((level) => {
          const levelCompleted = level.lessons.filter(l => completedSet.has(l.id)).length;
          const levelKey = level.name.toLowerCase();

          return (
            <div key={level.id} className={`rounded-xl border ${LEVEL_COLORS[levelKey] ?? "border-border bg-card/50"} overflow-hidden`}>
              {/* Level Header */}
              <div className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${LEVEL_LABEL_COLORS[levelKey] ?? "text-muted-foreground bg-secondary"}`}>
                    {level.name}
                  </span>
                  <p className="text-sm text-muted-foreground">{level.description}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">
                  {levelCompleted}/{level.lessons.length}
                </span>
              </div>

              {/* Lessons */}
              <div className="divide-y divide-border/20">
                {level.lessons.map((lesson, idx) => {
                  const isCompleted = completedSet.has(lesson.id);
                  const TypeIcon = TYPE_ICONS[lesson.type] ?? BookOpen;

                  return (
                    <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                      <div
                        data-testid={`lesson-item-${lesson.id}`}
                        className={`flex items-center gap-4 px-5 py-4 transition-colors cursor-pointer ${isCompleted ? "hover:bg-secondary/20" : "hover:bg-secondary/30"}`}
                      >
                        {/* Status indicator */}
                        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isCompleted ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <span className="text-xs font-bold">{idx + 1}</span>
                          )}
                        </div>

                        {/* Title and info */}
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${isCompleted ? "text-muted-foreground line-through" : "text-foreground"}`}>
                            {lesson.title}
                          </p>
                          <div className="flex items-center gap-3 mt-0.5">
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {lesson.durationMinutes} min
                            </span>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <TypeIcon className="h-3 w-3" />
                              {lesson.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
