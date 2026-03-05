"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VideoCard } from "@/components/video/video-card";
import { Loader } from "@/components/ui/loader";
import { FailureView } from "@/components/ui/failure-view";
import { apiClient, api } from "@/lib/api";
import { mapApiVideoToItem, type ApiVideosResponse, type VideoItemType } from "@/types/video";

const BANNER_IMG =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png";

export function HomeContent() {
  const { resolvedTheme } = useTheme();
  const [searchInput, setSearchInput] = useState("");
  const [videosList, setVideosList] = useState<VideoItemType[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "failure">("idle");
  const [showBanner, setShowBanner] = useState(true);
  const isDark = resolvedTheme === "dark";

  const fetchVideos = useCallback(async () => {
    setStatus("loading");
    try {
      const { data } = await apiClient.get<ApiVideosResponse>(api.videos(searchInput));
      const list = (data.videos || []).map(mapApiVideoToItem);
      setVideosList(list);
      setStatus("success");
    } catch {
      setStatus("failure");
    }
  }, [searchInput]);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const filteredList = videosList.filter((v) =>
    v.title.toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-full">
      {showBanner && (
        <div
          className="relative flex flex-col items-start gap-4 bg-cover bg-center p-6 md:p-8"
          style={{ backgroundImage: `url(${BANNER_IMG})` }}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex gap-4">
              <Image
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                alt="Nxt Watch"
                width={140}
                height={40}
                unoptimized
              />
              <p className="text-sm text-white max-w-[200px]">
                Buy Nxt Watch Premium prepaid plans with UPI
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowBanner(false)}
              className="shrink-0"
            >
              GET IT NOW
            </Button>
          </div>
        </div>
      )}

      <div className="p-4 md:p-6">
        <div className="mb-6 flex gap-2">
          <Input
            type="search"
            placeholder="Search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="max-w-sm"
          />
          <Button
            variant="secondary"
            size="icon"
            onClick={fetchVideos}
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {status === "loading" && <Loader />}
        {status === "failure" && (
          <FailureView isDark={isDark} onRetry={fetchVideos} />
        )}
        {status === "success" && (
          <>
            {filteredList.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-center">
                <Image
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                  alt="No results"
                  width={300}
                  height={200}
                  unoptimized
                />
                <h3 className="text-lg font-semibold">No Search results found</h3>
                <p className="text-sm text-muted-foreground">
                  Try different key words or remove search filter
                </p>
                <Button onClick={fetchVideos}>Retry</Button>
              </div>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredList.map((video) => (
                  <li key={video.id}>
                    <VideoCard video={video} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
