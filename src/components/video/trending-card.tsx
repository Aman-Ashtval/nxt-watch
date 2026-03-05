"use client";

import Link from "next/link";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import type { VideoItemType } from "@/types/video";
import { cn } from "@/lib/utils";

interface TrendingCardProps {
  video: VideoItemType;
  className?: string;
}

export function TrendingCard({ video, className }: TrendingCardProps) {
  const { id, title, thumbnailUrl, publishedAt, totalView, channel } = video;
  const { name, profileImageUrl } = channel;

  return (
    <Link
      href={`/videos/${id}`}
      className={cn(
        "group flex flex-col sm:flex-row gap-3 rounded-lg overflow-hidden transition-colors hover:bg-accent/30 p-2",
        className
      )}
    >
      <div className="relative w-full sm:w-72 aspect-video shrink-0 rounded-lg overflow-hidden bg-muted">
        <Image
          src={thumbnailUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 288px"
          unoptimized
        />
      </div>
      <div className="flex gap-3 flex-1 min-w-0">
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-muted hidden sm:block">
          <Image
            src={profileImageUrl}
            alt={name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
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
