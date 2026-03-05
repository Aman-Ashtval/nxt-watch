"use client";

import Link from "next/link";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import type { VideoItemType } from "@/types/video";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  video: VideoItemType;
  className?: string;
  variant?: "default" | "trending";
}

export function VideoCard({
  video,
  className,
  variant = "default",
}: VideoCardProps) {
  const { id, title, thumbnailUrl, publishedAt, totalView, channel } = video;
  const { name, profileImageUrl } = channel;

  return (
    <Link
      href={`/videos/${id}`}
      className={cn(
        "group block rounded-lg overflow-hidden transition-colors hover:bg-accent/30",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full bg-muted",
          variant === "trending" ? "aspect-video" : "aspect-video"
        )}
      >
        <Image
          src={thumbnailUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
        />
      </div>
      <div className="flex gap-3 p-2 md:p-3">
        {variant === "default" && (
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-muted">
            <Image
              src={profileImageUrl}
              alt={name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-sm font-medium text-foreground group-hover:text-primary">
            {title}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{name}</p>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <span>{totalView} views</span>
            <span>•</span>
            <span>{formatDistanceToNow(new Date(publishedAt), { addSuffix: true })}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
