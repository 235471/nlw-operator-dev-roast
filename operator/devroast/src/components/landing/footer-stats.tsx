import { AnimatedCounter } from "@/components/ui/animated-counter";
import { serverApi } from "@/trpc/server";

export async function FooterStats() {
  const stats = await serverApi.metrics.getStats();

  return (
    <>
      <div className="flex items-center gap-1">
        <AnimatedCounter value={stats.totalRoasts} /> <span>codes roasted</span>
      </div>
      <span>·</span>
      <div className="flex items-center gap-1">
        <span>avg score: </span>
        <AnimatedCounter
          value={stats.avgScore}
          format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
        />
        <span>/10</span>
      </div>
    </>
  );
}

export function FooterStatsSkeleton() {
  // Skeleton state before loading completes
  return (
    <>
      <div className="flex items-center gap-1">
        <div className="w-8 h-4 bg-border-primary animate-pulse rounded" />
        <span>codes roasted</span>
      </div>
      <span>·</span>
      <div className="flex items-center gap-1">
        <span>avg score: </span>
        <div className="w-6 h-4 bg-border-primary animate-pulse rounded" />
        <span>/10</span>
      </div>
    </>
  );
}
