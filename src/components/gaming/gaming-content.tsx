"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Gamepad2 } from "lucide-react";
import { Loader } from "@/components/ui/loader";
import { FailureView } from "@/components/ui/failure-view";
import { apiClient, api } from "@/lib/api";
import { mapApiVideoToItem, type ApiVideosResponse, type VideoItemType } from "@/types/video";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function GamingContent() {
  const { resolvedTheme } = useTheme();
  const [list, setList] = useState<VideoItemType[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "failure">("idle");

  const fetchGaming = useCallback(async () => {
    setStatus("loading");
    try {
      const { data } = await apiClient.get<ApiVideosResponse>(api.gaming);
      setList((data.videos || []).map(mapApiVideoToItem));
      setStatus("success");
    } catch {
      setStatus("failure");
    }
  }, []);

  useEffect(() => {
    fetchGaming();
  }, [fetchGaming]);

  const isDark = resolvedTheme === "dark";

  return (
    <div className="min-h-full">
      <div className="flex items-center gap-3 p-4 md:p-6 bg-muted/50 sticky top-14 z-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
          <Gamepad2 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Gaming</h1>
      </div>

      <div className="p-4 md:p-6">
        {status === "loading" && <Loader />}
        {status === "failure" && (
          <FailureView isDark={isDark} onRetry={fetchGaming} />
        )}
        {status === "success" && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {list.map((video) => (
              <li key={video.id}>
                <Link
                  href={`/videos/${video.id}`}
                  className={cn(
                    "group block rounded-lg overflow-hidden transition-colors hover:bg-accent/30"
                  )}
                >
                  <div className="relative aspect-video w-full bg-muted">
                    <Image
                      src={video.thumbnailUrl}
                      alt={video.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-2 text-sm font-medium text-foreground group-hover:text-primary">
                      {video.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {video.totalView} Watching Worldwide
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
