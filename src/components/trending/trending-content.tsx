"use client";

import { useState, useEffect, useCallback } from "react";
import { Flame } from "lucide-react";
import { TrendingCard } from "@/components/video/trending-card";
import { Loader } from "@/components/ui/loader";
import { FailureView } from "@/components/ui/failure-view";
import { apiClient, api } from "@/lib/api";
import { mapApiVideoToItem, type ApiVideosResponse, type VideoItemType } from "@/types/video";
import { useTheme } from "next-themes";

export function TrendingContent() {
  const { resolvedTheme } = useTheme();
  const [list, setList] = useState<VideoItemType[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "failure">("idle");

  const fetchTrending = useCallback(async () => {
    setStatus("loading");
    try {
      const { data } = await apiClient.get<ApiVideosResponse>(api.trending);
      setList((data.videos || []).map(mapApiVideoToItem));
      setStatus("success");
    } catch {
      setStatus("failure");
    }
  }, []);

  useEffect(() => {
    fetchTrending();
  }, [fetchTrending]);

  const isDark = resolvedTheme === "dark";

  return (
    <div className="min-h-full">
      <div className="flex items-center gap-3 p-4 md:p-6 bg-muted/50 sticky top-14 z-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
          <Flame className="h-6 w-6 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Trending</h1>
      </div>

      <div className="p-4 md:p-6">
        {status === "loading" && <Loader />}
        {status === "failure" && (
          <FailureView isDark={isDark} onRetry={fetchTrending} />
        )}
        {status === "success" && (
          <ul className="space-y-4">
            {list.map((video) => (
              <li key={video.id}>
                <TrendingCard video={video} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
