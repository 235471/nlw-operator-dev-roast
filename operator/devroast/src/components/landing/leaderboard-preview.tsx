import Link from "next/link";
import { LeaderboardEntryCard } from "@/components/leaderboard/leaderboard-entry";
import { SectionTitle } from "@/components/ui/section-title";
import { serverApi } from "@/trpc/server";

function ThCell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`font-mono text-xs text-text-tertiary uppercase tracking-wider ${className}`}
    >
      {children}
    </div>
  );
}

export async function LeaderboardPreview() {
  const [topThree, stats] = await Promise.all([
    serverApi.metrics.getShameLeaderboard(),
    serverApi.metrics.getStats(),
  ]);

  return (
    <section className="flex flex-col gap-6 w-full max-w-[960px]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <SectionTitle label="shame_leaderboard" />
          <p className="font-body text-[13px] text-text-tertiary">
            {"// the worst code on the internet, ranked by shame"}
          </p>
        </div>
        <Link
          href="/leaderboard"
          className="flex items-center font-mono text-xs text-text-secondary border border-border-primary px-3 py-1.5 hover:border-border-focus hover:text-text-primary transition-colors"
        >
          {"$ view_all >>"}
        </Link>
      </div>

      <div className="border border-border-primary w-full">
        <div className="flex items-center h-10 px-5 bg-bg-surface border-b border-border-primary gap-4">
          <ThCell className="w-[50px]">rank</ThCell>
          <ThCell className="w-[70px]">score</ThCell>
          <ThCell className="flex-1">code</ThCell>
          <ThCell className="w-[100px]">lang</ThCell>
        </div>

        {topThree.map((entry) => {
          const lines = entry.code
            .split("\n")
            .filter((l) => l.trim().length > 0)
            .slice(0, 3);

          return (
            <LeaderboardEntryCard.Root
              key={entry.rank}
              className="flex-row items-start px-5 py-4 border-b border-border-primary last:border-b-0 gap-4"
            >
              <LeaderboardEntryCard.Rank
                rank={entry.rank}
                className="w-[50px] pt-0.5"
              />
              <LeaderboardEntryCard.Score
                score={entry.score}
                className="w-[70px]"
              />

              <div className="flex-1 flex flex-col gap-0.5 min-w-0">
                {lines.map((line, i) => (
                  <span
                    key={String(i)}
                    className="font-mono text-xs text-text-secondary truncate"
                  >
                    {line}
                  </span>
                ))}
              </div>

              <span className="font-mono text-xs text-text-secondary w-[100px] text-right">
                {entry.language}
              </span>
            </LeaderboardEntryCard.Root>
          );
        })}

        <div className="flex items-center justify-center px-5 py-4">
          <Link
            href="/leaderboard"
            className="font-body text-xs text-text-tertiary hover:text-text-secondary transition-colors"
          >
            showing top 3 of {stats.totalRoasts} · view full leaderboard
            &gt;&gt;
          </Link>
        </div>
      </div>
    </section>
  );
}

export function LeaderboardPreviewSkeleton() {
  return (
    <section className="flex flex-col gap-6 w-full max-w-[960px]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <SectionTitle label="shame_leaderboard" />
          <div className="w-64 h-4 bg-border-primary animate-pulse rounded mt-1" />
        </div>
        <div className="w-24 h-8 border border-border-primary bg-bg-surface animate-pulse" />
      </div>

      <div className="border border-border-primary w-full">
        <div className="flex items-center h-10 px-5 bg-bg-surface border-b border-border-primary gap-4">
          <ThCell className="w-[50px]">rank</ThCell>
          <ThCell className="w-[70px]">score</ThCell>
          <ThCell className="flex-1">code</ThCell>
          <ThCell className="w-[100px]">lang</ThCell>
        </div>

        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex flex-row items-start px-5 py-4 border-b border-border-primary last:border-b-0 gap-4"
          >
            <div className="w-[50px] h-6 bg-border-primary animate-pulse rounded" />
            <div className="w-[70px] h-6 bg-border-primary animate-pulse rounded" />

            <div className="flex-1 flex flex-col gap-1.5 min-w-0">
              <div className="w-full max-w-sm h-3 bg-border-primary animate-pulse rounded" />
              <div className="w-full max-w-xs h-3 bg-border-primary animate-pulse rounded" />
              <div className="w-full max-w-md h-3 bg-border-primary animate-pulse rounded" />
            </div>

            <div className="w-[100px] h-4 bg-border-primary animate-pulse rounded block flex-shrink-0 ml-auto" />
          </div>
        ))}

        <div className="flex items-center justify-center px-5 py-4">
          <div className="w-64 h-4 bg-border-primary animate-pulse rounded" />
        </div>
      </div>
    </section>
  );
}
