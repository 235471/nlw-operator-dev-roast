import Link from "next/link";
import { LeaderboardHero } from "@/components/leaderboard/leaderboard-hero";
import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import { MOCK_LEADERBOARD } from "@/lib/mock-data";

export default function LeaderboardPage() {
  const avgScore =
    MOCK_LEADERBOARD.reduce((sum, e) => sum + e.score, 0) /
    MOCK_LEADERBOARD.length;

  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-text-primary">
      {/* Navbar */}
      <header className="flex items-center justify-between h-14 px-10 border-b border-border-primary bg-bg-page flex-shrink-0">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-mono font-bold text-xl text-accent-green">
            {">"}
          </span>
          <span className="font-mono font-medium text-lg text-text-primary">
            devroast
          </span>
        </Link>
        <nav>
          <Link
            href="/leaderboard"
            className="font-mono text-sm text-accent-green font-bold"
            aria-current="page"
          >
            leaderboard
          </Link>
        </nav>
      </header>

      {/* Content */}
      <main className="flex flex-col gap-10 px-20 py-10 w-full">
        <LeaderboardHero totalSubmissions={2847} avgScore={avgScore} />
        <LeaderboardTable entries={MOCK_LEADERBOARD} />
      </main>
    </div>
  );
}
