import { useListLanguages, useGetStats, useListProgress, getListLanguagesQueryKey, getGetStatsQueryKey, getListProgressQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Flame, BookOpen, Trophy, TrendingUp, ChevronRight, Zap } from "lucide-react";

const LANGUAGE_ICONS: Record<string, string> = {
  python: "🐍",
  javascript: "⚡",
  java: "☕",
  c: "⚙",
  cpp: "🔧",
};

const LANGUAGE_GRADIENTS: Record<string, string> = {
  python: "from-blue-500/20 to-blue-600/5 border-blue-500/20",
  javascript: "from-yellow-400/20 to-yellow-500/5 border-yellow-400/20",
  java: "from-orange-500/20 to-orange-600/5 border-orange-500/20",
  c: "from-slate-400/20 to-slate-500/5 border-slate-400/20",
  cpp: "from-indigo-500/20 to-indigo-600/5 border-indigo-500/20",
};

export function Home() {
  const { data: languages, isLoading: langLoading } = useListLanguages({
    query: { queryKey: getListLanguagesQueryKey() }
  });
  const { data: stats, isLoading: statsLoading } = useGetStats({
    query: { queryKey: getGetStatsQueryKey() }
  });
  const { data: progress } = useListProgress({
    query: { queryKey: getListProgressQueryKey() }
  });

  const activeLanguages = progress?.filter(p => (p.completedLessons?.length ?? 0) > 0) ?? [];

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold font-mono mb-1">Welcome back<span className="text-primary">.</span></h1>
        <p className="text-muted-foreground">Ready to level up today?</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {statsLoading ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)
        ) : (
          <>
            <StatCard
              icon={<Flame className="h-5 w-5 text-orange-400" />}
              label="Day Streak"
              value={stats?.currentStreak ?? 0}
              suffix="days"
              highlight
              data-testid="stat-streak"
            />
            <StatCard
              icon={<BookOpen className="h-5 w-5 text-blue-400" />}
              label="Lessons Done"
              value={stats?.totalLessonsCompleted ?? 0}
              data-testid="stat-lessons"
            />
            <StatCard
              icon={<TrendingUp className="h-5 w-5 text-green-400" />}
              label="Languages"
              value={stats?.totalLanguagesStarted ?? 0}
              suffix="started"
              data-testid="stat-languages"
            />
            <StatCard
              icon={<Trophy className="h-5 w-5 text-yellow-400" />}
              label="Best Streak"
              value={stats?.longestStreak ?? 0}
              suffix="days"
              data-testid="stat-best-streak"
            />
          </>
        )}
      </div>

      {/* In-progress languages */}
      {activeLanguages.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold font-mono">Continue Learning</h2>
            <Link href="/languages">
              <span className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                All languages <ChevronRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeLanguages.map(prog => {
              const lang = languages?.find(l => l.id === prog.languageId);
              if (!lang) return null;
              return (
                <Link key={prog.languageId} href={`/languages/${prog.languageId}/learn`}>
                  <div
                    className={`flex items-center gap-4 p-4 rounded-xl border bg-gradient-to-r cursor-pointer hover:scale-[1.02] transition-all ${LANGUAGE_GRADIENTS[prog.languageId] ?? "border-border bg-card/50"}`}
                    data-testid={`continue-${prog.languageId}`}
                  >
                    <div className="text-4xl">{LANGUAGE_ICONS[prog.languageId] ?? lang.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1.5">
                        <p className="font-bold font-mono">{lang.name}</p>
                        <span className="text-xs text-primary font-medium">{prog.percentComplete}%</span>
                      </div>
                      <Progress value={prog.percentComplete} className="h-1.5" />
                      <p className="text-xs text-muted-foreground mt-1.5">
                        {prog.completedLessons.length} / {lang.totalLessons} lessons
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* All Languages */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold font-mono">
            {activeLanguages.length === 0 ? "Start a Language" : "All Languages"}
          </h2>
          {activeLanguages.length > 0 && (
            <Link href="/languages">
              <span className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                See all <ChevronRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {langLoading ? (
            Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)
          ) : languages?.map(lang => {
            const prog = progress?.find(p => p.languageId === lang.id);
            const hasProgress = (prog?.completedLessons?.length ?? 0) > 0;

            return (
              <Link key={lang.id} href={`/languages/${lang.id}`}>
                <Card
                  data-testid={`lang-card-${lang.id}`}
                  className={`cursor-pointer hover:border-primary/50 transition-all hover:scale-[1.02] group border ${hasProgress ? "border-primary/20 bg-primary/5" : "border-border bg-card"}`}
                >
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div className="text-3xl">{LANGUAGE_ICONS[lang.id] ?? lang.icon}</div>
                      {hasProgress && (
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {prog!.percentComplete}%
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold font-mono">{lang.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{lang.description}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-3">
        <Link href="/memes">
          <div className="group flex items-center gap-3 p-4 rounded-xl border border-border bg-card/50 hover:border-accent/30 hover:bg-accent/5 transition-all cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <span className="text-xl">😂</span>
            </div>
            <div>
              <p className="font-medium text-sm">Coding Reels</p>
              <p className="text-xs text-muted-foreground">Memes & vibes</p>
            </div>
          </div>
        </Link>
        <Link href="/journal">
          <div className="group flex items-center gap-3 p-4 rounded-xl border border-border bg-card/50 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-sm">Journal</p>
              <p className="text-xs text-muted-foreground">Notes & goals</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

function StatCard({
  icon, label, value, suffix, highlight, "data-testid": testId
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  suffix?: string;
  highlight?: boolean;
  "data-testid"?: string;
}) {
  return (
    <div
      data-testid={testId}
      className={`rounded-xl border p-4 ${highlight ? "border-orange-500/20 bg-orange-500/5" : "border-border bg-card/50"}`}
    >
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold font-mono">{value}</span>
        {suffix && <span className="text-xs text-muted-foreground">{suffix}</span>}
      </div>
    </div>
  );
}
