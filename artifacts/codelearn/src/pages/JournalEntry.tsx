import { useState, useEffect } from "react";
import { useGetJournalEntry, useUpdateJournalEntry, useCreateJournalEntry, getGetJournalEntryQueryKey, getListJournalEntriesQueryKey } from "@workspace/api-client-react";
import { useParams, useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Save, Loader2, Plus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const TYPES = ["note", "todo", "reflection", "goal"] as const;
const LANGUAGES = [
  { id: "python", name: "Python" },
  { id: "javascript", name: "JavaScript" },
  { id: "java", name: "Java" },
  { id: "c", name: "C" },
  { id: "cpp", name: "C++" },
];

export function JournalEntryPage() {
  const { entryId } = useParams<{ entryId: string }>();
  const isNew = entryId === "new" || !entryId;
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<"note" | "todo" | "reflection" | "goal">("note");
  const [languageId, setLanguageId] = useState<string>("none");
  const [tags, setTags] = useState("");
  const [dirty, setDirty] = useState(false);

  const { data: entry, isLoading } = useGetJournalEntry(
    isNew ? -1 : Number(entryId),
    { query: { enabled: !isNew && !!entryId, queryKey: getGetJournalEntryQueryKey(Number(entryId)) } }
  );

  useEffect(() => {
    if (entry && !dirty) {
      setTitle(entry.title);
      setContent(entry.content);
      setType(entry.type as any);
      setLanguageId(entry.languageId ?? "none");
      setTags((entry.tags ?? []).join(", "));
    }
  }, [entry, dirty]);

  const updateMutation = useUpdateJournalEntry();
  const createMutation = useCreateJournalEntry();

  const handleSave = () => {
    const tagsArr = tags.split(",").map(t => t.trim()).filter(Boolean);
    const langId = languageId === "none" ? null : languageId;

    if (!title.trim()) {
      toast({ title: "Title is required", variant: "destructive" });
      return;
    }

    if (isNew) {
      createMutation.mutate(
        { data: { title, content, type, tags: tagsArr, languageId: langId, completed: false } },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListJournalEntriesQueryKey() });
            toast({ title: "Entry created" });
            setLocation("/journal");
          }
        }
      );
    } else {
      updateMutation.mutate(
        { entryId: Number(entryId), data: { title, content, type, tags: tagsArr, languageId: langId } },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListJournalEntriesQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetJournalEntryQueryKey(Number(entryId)) });
            toast({ title: "Entry saved" });
            setDirty(false);
          }
        }
      );
    }
  };

  const isPending = updateMutation.isPending || createMutation.isPending;

  if (!isNew && isLoading) {
    return (
      <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <Link href="/journal">
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Journal
          </button>
        </Link>
        <Button onClick={handleSave} disabled={isPending} className="gap-2" data-testid="btn-save-entry">
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : isNew ? <Plus className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          {isNew ? "Create" : "Save"}
        </Button>
      </div>

      <h1 className="text-xl font-bold font-mono">{isNew ? "New Entry" : "Edit Entry"}</h1>

      {/* Type selector */}
      <div className="grid grid-cols-4 gap-2">
        {TYPES.map(t => (
          <button
            key={t}
            data-testid={`type-${t}`}
            onClick={() => { setType(t); setDirty(true); }}
            className={`py-2 px-3 rounded-lg border text-sm font-medium capitalize transition-colors ${
              type === t
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-secondary/30 text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Title */}
      <div>
        <Input
          placeholder="Entry title..."
          value={title}
          onChange={e => { setTitle(e.target.value); setDirty(true); }}
          className="text-lg font-medium bg-card border-border"
          data-testid="input-title"
        />
      </div>

      {/* Content */}
      <div>
        <Textarea
          placeholder="Write your thoughts, code snippets, goals..."
          value={content}
          onChange={e => { setContent(e.target.value); setDirty(true); }}
          className="min-h-48 bg-card border-border font-mono text-sm resize-none"
          data-testid="input-content"
        />
      </div>

      {/* Language */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground font-medium">Language (optional)</label>
          <Select
            value={languageId}
            onValueChange={v => { setLanguageId(v); setDirty(true); }}
          >
            <SelectTrigger className="bg-card border-border" data-testid="select-language">
              <SelectValue placeholder="None" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {LANGUAGES.map(lang => (
                <SelectItem key={lang.id} value={lang.id}>{lang.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs text-muted-foreground font-medium">Tags (comma-separated)</label>
          <Input
            placeholder="loops, debugging, oop..."
            value={tags}
            onChange={e => { setTags(e.target.value); setDirty(true); }}
            className="bg-card border-border"
            data-testid="input-tags"
          />
        </div>
      </div>
    </div>
  );
}
