const skeletonRows = ["row-1", "row-2", "row-3", "row-4", "row-5"];
const skeletonLines = ["line-1", "line-2", "line-3", "line-4"];

export function LeaderboardTableSkeleton() {
  return (
    <div className="flex flex-col gap-5 w-full">
      {skeletonRows.map((rowKey) => (
        <div
          key={rowKey}
          className="flex flex-col border border-border-primary w-full bg-bg-input"
        >
          <div className="flex items-center justify-between h-12 px-5 border-b border-border-primary bg-bg-surface">
            <div className="flex items-center gap-4">
              <div className="w-10 h-4 bg-border-primary animate-pulse rounded" />
              <div className="w-16 h-4 bg-border-primary animate-pulse rounded" />
            </div>
            <div className="w-24 h-4 bg-border-primary animate-pulse rounded" />
          </div>

          <div className="flex gap-3 py-4 px-5">
            <div className="w-10 h-20 bg-border-primary animate-pulse rounded" />
            <div className="flex flex-col gap-2 flex-1">
              {skeletonLines.map((lineKey) => (
                <div
                  key={`${rowKey}-${lineKey}`}
                  className="h-3 bg-border-primary animate-pulse rounded"
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
