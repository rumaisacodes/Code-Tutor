import { useState, useEffect, useRef, useCallback } from "react";
import { useListMemes, useLikeMeme, getListMemesQueryKey } from "@workspace/api-client-react";
import { Heart, Share2, Tag, ChevronUp, ChevronDown, Loader2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

export function Memes() {
  const [page, setPage] = useState(1);
  const [allMemes, setAllMemes] = useState<any[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number | null>(null);
  const queryClient = useQueryClient();

  const LIMIT = 10;

  const { data, isLoading } = useListMemes(
    { page, limit: LIMIT },
    { query: { queryKey: getListMemesQueryKey({ page, limit: LIMIT }) } }
  );

  const likeMutation = useLikeMeme();

  useEffect(() => {
    if (data?.memes) {
      setAllMemes(prev => {
        const existingIds = new Set(prev.map((m: any) => m.id));
        const newMemes = data.memes.filter((m: any) => !existingIds.has(m.id));
        return [...prev, ...newMemes];
      });
    }
  }, [data]);

  const goNext = useCallback(() => {
    if (currentIdx < allMemes.length - 1) {
      setCurrentIdx(prev => prev + 1);
      // Load more when near end
      if (currentIdx >= allMemes.length - 3 && data && allMemes.length < data.total) {
        setPage(prev => prev + 1);
      }
    }
  }, [currentIdx, allMemes.length, data]);

  const goPrev = useCallback(() => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  }, [currentIdx]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === " ") { e.preventDefault(); goNext(); }
      if (e.key === "ArrowUp") { e.preventDefault(); goPrev(); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev]);

  // Touch swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartY.current = null;
  };

  const handleLike = (memeId: number) => {
    if (likedIds.has(memeId)) return;
    likeMutation.mutate(
      { memeId },
      {
        onSuccess: (updated) => {
          setLikedIds(prev => new Set([...prev, memeId]));
          setAllMemes(prev => prev.map(m => m.id === memeId ? updated : m));
        }
      }
    );
  };

  const currentMeme = allMemes[currentIdx];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-black flex flex-col select-none md:relative md:h-[calc(100vh-0px)]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ touchAction: "none" }}
    >
      {isLoading && allMemes.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
        </div>
      ) : !currentMeme ? (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          No memes found
        </div>
      ) : (
        <div className="relative flex-1 flex items-center justify-center overflow-hidden">
          {/* Meme image */}
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <img
              key={currentMeme.id}
              src={currentMeme.imageUrl}
              alt={currentMeme.title}
              className="max-h-full max-w-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://placehold.co/600x600/0d1117/3fb950?text=${encodeURIComponent(currentMeme.title.slice(0, 30))}`;
              }}
            />
          </div>

          {/* Gradient overlays */}
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />

          {/* Top: counter */}
          <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none">
            <span className="text-xs text-white/70 bg-black/40 px-3 py-1 rounded-full font-mono">
              {currentIdx + 1} / {data?.total ?? allMemes.length}
            </span>
          </div>

          {/* Right: action buttons */}
          <div className="absolute right-4 bottom-32 flex flex-col items-center gap-6">
            <button
              data-testid={`btn-like-${currentMeme.id}`}
              onClick={() => handleLike(currentMeme.id)}
              className="flex flex-col items-center gap-1"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${likedIds.has(currentMeme.id) ? "bg-red-500" : "bg-white/10 hover:bg-white/20"}`}>
                <Heart className={`h-6 w-6 ${likedIds.has(currentMeme.id) ? "text-white fill-white" : "text-white"}`} />
              </div>
              <span className="text-xs text-white font-medium">{currentMeme.likes + (likedIds.has(currentMeme.id) ? 1 : 0)}</span>
            </button>

            <button
              data-testid="btn-share"
              onClick={() => navigator.share?.({ title: currentMeme.title, url: window.location.href })}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Share2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs text-white/70">Share</span>
            </button>
          </div>

          {/* Nav arrows (desktop) */}
          <div className="hidden md:flex absolute right-20 top-1/2 -translate-y-1/2 flex-col gap-3">
            <button
              onClick={goPrev}
              disabled={currentIdx === 0}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-30 transition-colors"
            >
              <ChevronUp className="h-5 w-5 text-white" />
            </button>
            <button
              onClick={goNext}
              disabled={currentIdx >= allMemes.length - 1}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center disabled:opacity-30 transition-colors"
            >
              <ChevronDown className="h-5 w-5 text-white" />
            </button>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-4 left-4 right-20 text-white">
            <p className="font-bold text-base leading-snug mb-2">{currentMeme.title}</p>
            {currentMeme.tags && currentMeme.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {currentMeme.tags.slice(0, 3).map((tag: string) => (
                  <span key={tag} className="flex items-center gap-1 text-xs bg-white/10 px-2 py-0.5 rounded-full text-white/80">
                    <Tag className="h-2.5 w-2.5" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Swipe hint */}
      {allMemes.length > 0 && currentIdx === 0 && (
        <div className="absolute bottom-20 left-0 right-0 flex justify-center pointer-events-none animate-bounce">
          <div className="flex flex-col items-center gap-1 text-white/40 text-xs">
            <ChevronDown className="h-4 w-4" />
            <span>Swipe or scroll to see more</span>
          </div>
        </div>
      )}
    </div>
  );
}
