import { useListLanguages, getListLanguagesQueryKey, useListProgress, getListProgressQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ChevronRight } from "lucide-react";

const LANGUAGE_ICONS: Record<string, string> = {
  python: "🐍",
  javascript: "⚡",
  java: "☕",
  c: "⚙",
  cpp: "🔧",
};

const LANGUAGE_COLORS: Record<string, string> = {
  python: "from-blue-500/20 to-blue-600/5 border-blue-500/30",
  javascript: "from-yellow-400/20 to-yellow-500/5 border-yellow-400/30",
  java: "from-orange-500/20 to-orange-600/5 border-orange-500/30",
  c: "from-slate-400/20 to-slate-500/5 border-slate-400/30",
  cpp: "from-indigo-500/20 to-indigo-600/5 border-indigo-500/30",
};

const LEVEL_LABELS = ["Beginner", "Intermediate", "Advanced"];

export function Languages() {
  const { data: languages, isLoading: langLoading } = useListLanguages({
    query: { queryKey: getListLanguagesQueryKey() }
  });
  const { data: progress } = useListProgress({
    query: { queryKey: getListProgressQueryKey() }
  });

  const getProgress = (langId: string) => progress?.find(p => p.languageId === langId);

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-mono mb-1">Choose a Language</h1>
        <p className="text-muted-foreground">Pick your language and start your journey from zero to fluent.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {langLoading ? (
          Array(5).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))
        ) : languages?.map((lang) => {
          const prog = getProgress(lang.id);
          const percent = prog?.percentComplete ?? 0;
          const hasStarted = percent > 0;

          return (
            <Link key={lang.id} href={`/languages/${lang.id}`}>
              <div
                data-testid={`language-card-${lang.id}`}
                className={`group relative flex items-center gap-5 p-5 rounded-xl border bg-gradient-to-r cursor-pointer transition-all hover:scale-[1.01] hover:shadow-lg hover:shadow-primary/5 ${LANGUAGE_COLORS[lang.id] ?? "from-secondary/50 border-border"}`}
              >
                <div className="text-5xl select-none">{LANGUAGE_ICONS[lang.id] ?? lang.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-xl font-mono">{lang.name}</h3>
                    {hasStarted && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                        In Progress
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1 mb-3">{lang.description}</p>
                  {hasStarted ? (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{prog?.completedLessons.length ?? 0} / {lang.totalLessons} lessons</span>
                        <span>{percent}%</span>
                      </div>
                      <Progress value={percent} className="h-1.5" />
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      {LEVEL_LABELS.map(l => (
                        <span key={l} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                          {l}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 p-4 rounded-xl border border-border bg-card/50">
        <p className="text-sm text-muted-foreground text-center">
          Not sure where to start? Take a quick assessment to find the right level.
        </p>
      </div>
    </div>
  );
}
