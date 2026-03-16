export function RoastSkeleton() {
  return (
    <div className="flex flex-col gap-10 w-full">
      <div className="flex items-center gap-12 w-full">
        <div className="h-[180px] w-[180px] rounded-full border border-border-primary bg-bg-surface/60 animate-pulse" />
        <div className="flex flex-col gap-4 flex-1">
          <div className="h-4 w-40 rounded bg-bg-surface/60 animate-pulse" />
          <div className="h-16 w-full rounded bg-bg-surface/60 animate-pulse" />
          <div className="h-3 w-52 rounded bg-bg-surface/60 animate-pulse" />
          <div className="h-8 w-28 rounded bg-bg-surface/60 animate-pulse" />
        </div>
      </div>

      <div className="h-px bg-border-primary w-full" />

      <div className="flex flex-col gap-4">
        <div className="h-4 w-32 rounded bg-bg-surface/60 animate-pulse" />
        <div className="h-48 w-full rounded border border-border-primary bg-bg-input/60 animate-pulse" />
      </div>

      <div className="h-px bg-border-primary w-full" />

      <div className="flex flex-col gap-5">
        <div className="h-4 w-40 rounded bg-bg-surface/60 animate-pulse" />
        <div className="grid grid-cols-2 gap-5">
          <div className="h-32 rounded border border-border-primary bg-bg-input/60 animate-pulse" />
          <div className="h-32 rounded border border-border-primary bg-bg-input/60 animate-pulse" />
          <div className="h-32 rounded border border-border-primary bg-bg-input/60 animate-pulse" />
          <div className="h-32 rounded border border-border-primary bg-bg-input/60 animate-pulse" />
        </div>
      </div>

      <div className="h-px bg-border-primary w-full" />

      <div className="flex flex-col gap-5">
        <div className="h-4 w-36 rounded bg-bg-surface/60 animate-pulse" />
        <div className="h-56 w-full rounded border border-border-primary bg-bg-input/60 animate-pulse" />
      </div>
    </div>
  );
}
