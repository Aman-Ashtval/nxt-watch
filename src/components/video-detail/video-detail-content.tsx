"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import { ThumbsUp, ThumbsDown, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/ui/loader";
import { FailureView } from "@/components/ui/failure-view";
import { useAppStore } from "@/stores/use-app-store";
import { apiClient, api } from "@/lib/api";
import { mapApiVideoToItem, type ApiVideoDetailsResponse, type VideoItemType } from "@/types/video";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

export function VideoDetailContent({ videoId }: { videoId: string }) {
  const { resolvedTheme } = useTheme();
  const { addOrRemoveSavedVideo, isVideoSaved } = useAppStore();
  const [video, setVideo] = useState<VideoItemType | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "failure">("idle");
  const [isLike, setIsLike] = useState(false);
  const [isDislike, setIsDislike] = useState(false);

  const saved = video ? isVideoSaved(video.id) : false;

  const fetchVideo = useCallback(async () => {
    setStatus("loading");
    try {
      const { data } = await apiClient.get<ApiVideoDetailsResponse>(api.videoById(videoId));
      setVideo(mapApiVideoToItem(data.video_details));
      setStatus("success");
    } catch {
      setStatus("failure");
    }
  }, [videoId]);

  useEffect(() => {
    fetchVideo();
  }, [fetchVideo]);

  const isDark = resolvedTheme === "dark";

  if (status === "loading") return <Loader className="min-h-[400px]" />;
  if (status === "failure")
    return (
      <div className="p-6">
        <FailureView isDark={isDark} onRetry={fetchVideo} />
      </div>
    );
  if (!video) return null;

  const { title, videoUrl, totalView, publishedAt, channel, description } = video;
  const { name, profileImageUrl, subscriberCount } = channel;

  function handleSave() {
    if (video) addOrRemoveSavedVideo(video);
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="aspect-video w-full max-w-4xl rounded-lg overflow-hidden bg-black">
        {videoUrl && (
          <ReactPlayer
            url={videoUrl}
            width="100%"
            height="100%"
            controls
            config={{
              file: { attributes: { controlsList: "nodownload" } },
            }}
          />
        )}
      </div>

      <div className="space-y-3">
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{totalView} views</span>
          <span>•</span>
          <span>{formatDistanceToNow(new Date(publishedAt), { addSuffix: true })}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant={isLike ? "secondary" : "outline"}
            size="sm"
            onClick={() => {
              setIsLike((p) => !p);
              if (isDislike) setIsDislike(false);
            }}
          >
            <ThumbsUp className={cn("mr-1 h-4 w-4", isLike && "fill-current")} />
            Like
          </Button>
          <Button
            variant={isDislike ? "secondary" : "outline"}
            size="sm"
            onClick={() => {
              setIsDislike((p) => !p);
              if (isLike) setIsLike(false);
            }}
          >
            <ThumbsDown className={cn("mr-1 h-4 w-4", isDislike && "fill-current")} />
            Dislike
          </Button>
          <Button
            variant={saved ? "secondary" : "outline"}
            size="sm"
            onClick={handleSave}
          >
            <Bookmark className={cn("mr-1 h-4 w-4", saved && "fill-current")} />
            {saved ? "Saved" : "Save"}
          </Button>
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted">
          <Image
            src={profileImageUrl}
            alt={name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">
            {subscriberCount ?? "0"} Subscribers
          </p>
          {description && (
            <p className="mt-2 text-sm text-muted-foreground whitespace-pre-wrap">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
