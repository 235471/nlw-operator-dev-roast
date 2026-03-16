import { cacheLife } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { LeaderboardHero } from "@/components/leaderboard/leaderboard-hero";
import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import { LeaderboardTableSkeleton } from "@/components/leaderboard/leaderboard-table-skeleton";
import { Navbar, NavLink } from "@/components/ui/navbar";
import { highlight } from "@/lib/highlight";
import { serverApi } from "@/trpc/server";

interface LeaderboardPageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

async function LeaderboardHeroContainer() {
  "use cache";
  cacheLife("hours");
  const stats = await serverApi.metrics.getStats();

  return (
    <LeaderboardHero
      totalSubmissions={stats.totalRoasts}
      avgScore={stats.avgScore}
    />
  );
}

async function LeaderboardContentCached({ page }: { page: number }) {
  "use cache";
  cacheLife("hours");

  const { items, totalCount, pageSize } =
    await serverApi.metrics.getLeaderboardPage({ page });

  const itemsWithHighlight = await Promise.all(
    items.map(async (entry) => {
      const codeLines = await highlight(entry.code, entry.language);
      return {
        rank: entry.rank,
        score: entry.score,
        language: entry.language,
        lines: codeLines.length,
        codeLines,
      };
    }),
  );

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <>
      <LeaderboardTable entries={itemsWithHighlight} />
      <div className="flex items-center justify-between border border-border-primary bg-bg-surface px-5 py-4">
        {hasPrev ? (
          <Link
            href={`/leaderboard?page=${page - 1}`}
            className="font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            {"< prev"}
          </Link>
        ) : (
          <span className="font-mono text-xs text-text-tertiary">
            {"< prev"}
          </span>
        )}

        <span className="font-mono text-xs text-text-tertiary">
          page {page} of {totalPages}
        </span>

        {hasNext ? (
          <Link
            href={`/leaderboard?page=${page + 1}`}
            className="font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            {"next >"}
          </Link>
        ) : (
          <span className="font-mono text-xs text-text-tertiary">
            {"next >"}
          </span>
        )}
      </div>
    </>
  );
}

async function LeaderboardContent({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParamStr } = await searchParams;
  const pageParam = Number.parseInt(pageParamStr ?? "1", 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  return <LeaderboardContentCached page={page} />;
}

export default async function LeaderboardPage({
  searchParams,
}: LeaderboardPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-text-primary">
      {/* Navbar */}
      <Navbar className="px-10 flex-shrink-0">
        <NavLink
          href="/leaderboard"
          className="text-accent-green font-bold"
          aria-current="page"
        >
          leaderboard
        </NavLink>
      </Navbar>

      {/* Content */}
      <main className="flex flex-col gap-10 px-20 py-10 w-full">
        <Suspense
          fallback={
            <div className="h-[120px] w-full animate-pulse bg-bg-surface/50 rounded-lg border border-border-primary" />
          }
        >
          <LeaderboardHeroContainer />
        </Suspense>
        <Suspense fallback={<LeaderboardTableSkeleton />}>
          <LeaderboardContent searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
