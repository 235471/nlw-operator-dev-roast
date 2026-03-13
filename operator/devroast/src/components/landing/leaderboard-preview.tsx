import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { LeaderboardEntryCard } from "@/components/leaderboard/leaderboard-entry";
import { MOCK_LEADERBOARD } from "@/lib/mock-data";

// Table header cell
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

export function LeaderboardPreview() {
  const topThree = MOCK_LEADERBOARD.slice(0, 3);

  return (
    <section className="flex flex-col gap-6 w-full max-w-[960px]">
      {/* Section header */}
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

      {/* Table */}
      <div className="border border-border-primary w-full">
        {/* Header row */}
        <div className="flex items-center h-10 px-5 bg-bg-surface border-b border-border-primary gap-4">
          <ThCell className="w-[50px]">rank</ThCell>
          <ThCell className="w-[70px]">score</ThCell>
          <ThCell className="flex-1">code</ThCell>
          <ThCell className="w-[100px]">lang</ThCell>
        </div>

        {/* Rows */}
        {topThree.map((entry) => {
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
                {entry.codeLines.slice(0, 3).map((line, i) => (
                  <span
                    key={String(i)}
                    className="font-mono text-xs text-text-secondary truncate"
                  >
                    {line.tokens.map((t) => t.text).join("")}
                  </span>
                ))}
              </div>

              <span className="font-mono text-xs text-text-secondary w-[100px] text-right">
                {entry.language}
              </span>
            </LeaderboardEntryCard.Root>
          );
        })}

        {/* Fade hint */}
        <div className="flex items-center justify-center px-5 py-4">
          <Link
            href="/leaderboard"
            className="font-body text-xs text-text-tertiary hover:text-text-secondary transition-colors"
          >
            showing top 3 of 2,847 · view full leaderboard &gt;&gt;
          </Link>
        </div>
      </div>
    </section>
  );
}
