import { useGetLesson, useCompleteLesson, getGetLessonQueryKey, getGetProgressQueryKey, getListProgressQueryKey } from "@workspace/api-client-react";
import { useParams, Link, useLocation } from "wouter";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Clock, BookMarked, Youtube, Code2, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useQueryClient } from "@tanstack/react-query";

const LANGUAGE_NAMES: Record<string, string> = {
  python: "Python", javascript: "JavaScript", java: "Java", c: "C", cpp: "C++",
};

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="relative rounded-lg overflow-hidden border border-border bg-[#0d1117] my-4">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/50 bg-[#161b22]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <button
          onClick={handleCopy}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-0.5 rounded"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-[#e6edf3] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Lesson() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const [completed, setCompleted] = useState(false);

  const { data: lesson, isLoading } = useGetLesson(lessonId!, {
    query: { enabled: !!lessonId, queryKey: getGetLessonQueryKey(lessonId!) }
  });

  const completeMutation = useCompleteLesson();

  const handleComplete = () => {
    if (!lesson) return;
    completeMutation.mutate(
      { languageId: lesson.languageId, lessonId: lesson.id },
      {
        onSuccess: () => {
          setCompleted(true);
          queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey(lesson.languageId) });
          queryClient.invalidateQueries({ queryKey: getListProgressQueryKey() });
        }
      }
    );
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-32 rounded-xl" />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Lesson not found.</p>
      </div>
    );
  }

  const langName = LANGUAGE_NAMES[lesson.languageId] ?? lesson.languageId;

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6 pb-16">
      {/* Back */}
      <Link href={`/languages/${lesson.languageId}/learn`}>
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" />
          {langName} Curriculum
        </button>
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span className="capitalize">{langName}</span>
          <span>•</span>
          <span className="capitalize">{lesson.level}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {lesson.durationMinutes} min
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-mono">{lesson.title}</h1>
      </div>

      {/* Main Content */}
      <div className="prose prose-invert prose-sm max-w-none rounded-xl border border-border bg-card p-6">
        <ReactMarkdown
          components={{
            code(props) {
              const { children, className } = props;
              const isBlock = className?.startsWith("language-");
              if (isBlock) {
                return <CodeBlock code={String(children).replace(/\n$/, "")} />;
              }
              return <code className="bg-secondary px-1.5 py-0.5 rounded text-primary font-mono text-xs">{children}</code>;
            },
            h1: ({ children }) => <h1 className="text-xl font-bold font-mono text-foreground mb-4 mt-6">{children}</h1>,
            h2: ({ children }) => <h2 className="text-lg font-bold font-mono text-foreground mb-3 mt-5">{children}</h2>,
            h3: ({ children }) => <h3 className="text-base font-bold text-foreground mb-2 mt-4">{children}</h3>,
            p: ({ children }) => <p className="text-muted-foreground mb-3 leading-relaxed">{children}</p>,
            ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-3 text-muted-foreground">{children}</ul>,
            li: ({ children }) => <li className="text-muted-foreground">{children}</li>,
            strong: ({ children }) => <strong className="text-foreground font-semibold">{children}</strong>,
          }}
        >
          {lesson.content}
        </ReactMarkdown>
      </div>

      {/* Code Example */}
      {lesson.codeExample && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Code2 className="h-4 w-4 text-primary" />
            <h3 className="font-bold font-mono text-sm">Try It</h3>
          </div>
          <CodeBlock code={lesson.codeExample} />
        </div>
      )}

      {/* Book Recommendations */}
      {lesson.bookRecommendations && lesson.bookRecommendations.length > 0 && (
        <div className="rounded-xl border border-border bg-card/50 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-accent" />
            <h3 className="font-bold font-mono text-sm">Recommended Books</h3>
          </div>
          <div className="space-y-2">
            {lesson.bookRecommendations.map((book, i) => (
              <a
                key={i}
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 hover:border-accent/30 transition-colors"
                data-testid={`book-rec-${i}`}
              >
                <p className="text-sm font-medium text-foreground">{book.title}</p>
                <p className="text-xs text-muted-foreground">by {book.author}</p>
                {book.description && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{book.description}</p>
                )}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Video Recommendations */}
      {lesson.videoRecommendations && lesson.videoRecommendations.length > 0 && (
        <div className="rounded-xl border border-border bg-card/50 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Youtube className="h-4 w-4 text-red-400" />
            <h3 className="font-bold font-mono text-sm">Watch & Learn</h3>
          </div>
          <div className="space-y-2">
            {lesson.videoRecommendations.map((video, i) => (
              <a
                key={i}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 hover:border-red-400/30 transition-colors"
                data-testid={`video-rec-${i}`}
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <Youtube className="h-5 w-5 text-red-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{video.title}</p>
                  <p className="text-xs text-muted-foreground">{video.channel}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Complete Button */}
      <div className="sticky bottom-4 md:static">
        {completed ? (
          <div className="flex items-center justify-center gap-2 p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary font-medium">
            <CheckCircle2 className="h-5 w-5" />
            Lesson Complete
          </div>
        ) : (
          <Button
            className="w-full gap-2 py-6 text-base"
            onClick={handleComplete}
            disabled={completeMutation.isPending}
            data-testid="btn-complete-lesson"
          >
            {completeMutation.isPending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <CheckCircle2 className="h-5 w-5" />
            )}
            Mark as Complete
          </Button>
        )}
      </div>
    </div>
  );
}
