"use client";

import Image from "next/image";
import { Bookmark } from "lucide-react";
import { useAppStore } from "@/stores/use-app-store";
import { TrendingCard } from "@/components/video/trending-card";

export function SavedVideosContent() {
  const savedVideos = useAppStore((s) => s.savedVideos);

  if (savedVideos.length === 0) {
    return (
      <div className="min-h-full">
        <div className="flex items-center gap-3 p-4 md:p-6 bg-muted/50 sticky top-14 z-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30">
            <Bookmark className="h-6 w-6 text-amber-600 dark:text-amber-400" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Saved Videos</h1>
        </div>
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 p-6 text-center">
          <Image
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="No saved videos"
            width={300}
            height={250}
            unoptimized
          />
          <h3 className="text-lg font-semibold text-foreground">
            No saved videos found
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            You can save your videos while watching them
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <div className="flex items-center gap-3 p-4 md:p-6 bg-muted/50 sticky top-14 z-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30">
          <Bookmark className="h-6 w-6 text-amber-600 dark:text-amber-400" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Saved Videos</h1>
      </div>
      <div className="p-4 md:p-6">
        <ul className="space-y-4">
          {savedVideos.map((video) => (
            <li key={video.id}>
              <TrendingCard video={video} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
