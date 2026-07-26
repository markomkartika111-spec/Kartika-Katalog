import { cn } from "@/lib/utils";

/** Shimmering placeholder block used while data (product lists, detail pages) is loading. */
function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton animate-shimmer rounded-xl", className)} aria-hidden="true" />;
}

export { Skeleton };
