import { useState } from "react";
import { useListJournalEntries, useDeleteJournalEntry, useUpdateJournalEntry, getListJournalEntriesQueryKey } from "@workspace/api-client-react";
import { Link, useLocation } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Plus, FileText, CheckSquare, Lightbulb, Target, Trash2, Edit3, Check, Filter } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  note: FileText,
  todo: CheckSquare,
  reflection: Lightbulb,
  goal: Target,
};

const TYPE_COLORS: Record<string, string> = {
  note: "text-blue-400 bg-blue-400/10",
  todo: "text-green-400 bg-green-400/10",
  reflection: "text-yellow-400 bg-yellow-400/10",
  goal: "text-purple-400 bg-purple-400/10",
};

const LANGUAGE_BADGES: Record<string, string> = {
  python: "Python",
  javascript: "JavaScript",
  java: "Java",
  c: "C",
  cpp: "C++",
};

type FilterType = "all" | "note" | "todo" | "reflection" | "goal";

export function Journal() {
  const [, setLocation] = useLocation();
  const [filter, setFilter] = useState<FilterType>("all");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: entries, isLoading } = useListJournalEntries({
    query: { queryKey: getListJournalEntriesQueryKey() }
  });

  const deleteMutation = useDeleteJournalEntry();
  const toggleMutation = useUpdateJournalEntry();

  const handleDelete = (id: number) => {
    deleteMutation.mutate({ entryId: id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListJournalEntriesQueryKey() });
        toast({ title: "Entry deleted" });
      }
    });
  };

  const handleToggleTodo = (id: number, completed: boolean) => {
    toggleMutation.mutate({ entryId: id, data: { completed: !completed } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListJournalEntriesQueryKey() });
      }
    });
  };

  const filtered = entries?.filter(e => filter === "all" || e.type === filter) ?? [];

  const FILTERS: { key: FilterType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "note", label: "Notes" },
    { key: "todo", label: "Todos" },
    { key: "reflection", label: "Reflections" },
    { key: "goal", label: "Goals" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-mono mb-1">Coding Journal</h1>
          <p className="text-sm text-muted-foreground">Notes, todos, reflections, and goals</p>
        </div>
        <Button
          onClick={() => setLocation("/journal/new")}
          className="gap-2"
          data-testid="btn-new-entry"
        >
          <Plus className="h-4 w-4" />
          New Entry
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f.key}
            data-testid={`filter-${f.key}`}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f.key
                ? "bg-primary/10 text-primary border border-primary/20"
                : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Entries */}
      {isLoading ? (
        <div className="space-y-3">
          {Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/50 p-12 text-center">
          <FileText className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground font-medium">No entries yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            {filter === "all" ? "Start documenting your coding journey." : `No ${filter}s yet.`}
          </p>
          <Button
            variant="outline"
            className="mt-4 gap-2"
            onClick={() => setLocation("/journal/new")}
          >
            <Plus className="h-4 w-4" />
            Create First Entry
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(entry => {
            const TypeIcon = TYPE_ICONS[entry.type] ?? FileText;
            const isTodo = entry.type === "todo";

            return (
              <div
                key={entry.id}
                data-testid={`journal-entry-${entry.id}`}
                className="rounded-xl border border-border bg-card/50 p-4 hover:border-border/80 transition-colors"
              >
                <div className="flex items-start gap-3">
                  {/* Todo checkbox or type icon */}
                  {isTodo ? (
                    <button
                      onClick={() => handleToggleTodo(entry.id, entry.completed ?? false)}
                      className={`mt-0.5 w-6 h-6 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                        entry.completed
                          ? "bg-primary border-primary"
                          : "border-border hover:border-primary"
                      }`}
                      data-testid={`toggle-todo-${entry.id}`}
                    >
                      {entry.completed && <Check className="h-3.5 w-3.5 text-primary-foreground" />}
                    </button>
                  ) : (
                    <div className={`mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${TYPE_COLORS[entry.type] ?? "text-muted-foreground bg-secondary"}`}>
                      <TypeIcon className="h-4 w-4" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/journal/${entry.id}`}>
                        <p className={`font-medium text-sm cursor-pointer hover:text-primary transition-colors ${isTodo && entry.completed ? "line-through text-muted-foreground" : ""}`}>
                          {entry.title}
                        </p>
                      </Link>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => setLocation(`/journal/${entry.id}`)}
                          className="p-1.5 rounded hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                          data-testid={`btn-edit-${entry.id}`}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="p-1.5 rounded hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                          data-testid={`btn-delete-${entry.id}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {entry.content && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{entry.content}</p>
                    )}

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-muted-foreground">
                        {new Date(entry.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                      {entry.languageId && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">
                          {LANGUAGE_BADGES[entry.languageId] ?? entry.languageId}
                        </span>
                      )}
                      {entry.tags && entry.tags.slice(0, 2).map((tag: string) => (
                        <span key={tag} className="text-xs px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
