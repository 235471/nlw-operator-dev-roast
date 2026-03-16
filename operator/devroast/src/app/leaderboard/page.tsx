import Link from "next/link";
import { Navbar, NavLink } from "@/components/ui/navbar";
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
        <LeaderboardHero totalSubmissions={2847} avgScore={avgScore} />
        <LeaderboardTable entries={MOCK_LEADERBOARD} />
      </main>
    </div>
  );
}
