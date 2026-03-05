"use client";

import Image from "next/image";
import { Button } from "./button";
import { cn } from "@/lib/utils";

const LIGHT_IMG =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png";
const DARK_IMG =
  "https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png";

interface FailureViewProps {
  isDark?: boolean;
  onRetry: () => void;
  className?: string;
}

export function FailureView({
  isDark = false,
  onRetry,
  className,
}: FailureViewProps) {
  const imgSrc = isDark ? DARK_IMG : LIGHT_IMG;
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center min-h-[300px] gap-4 p-6 text-center",
        className
      )}
    >
      <Image
        src={imgSrc}
        alt="Something went wrong"
        width={300}
        height={200}
        unoptimized
        className="object-contain"
      />
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Oops! Something Went Wrong
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          We are having some trouble to complete your request. Please try again.
        </p>
      </div>
      <Button onClick={onRetry}>Retry</Button>
    </div>
  );
}
