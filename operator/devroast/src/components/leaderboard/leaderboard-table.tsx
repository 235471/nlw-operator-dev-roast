import type { CodeLine } from "@/lib/highlight";
import { LeaderboardEntryCard } from "./leaderboard-entry";

interface LeaderboardTableProps {
  entries: {
    rank: number;
    score: number;
    language: string;
    lines: number;
    codeLines: CodeLine[];
  }[];
}

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  return (
    <div className="flex flex-col gap-5 w-full">
      {entries.map((entry) => (
        <LeaderboardEntryCard.Root key={entry.rank}>
          <LeaderboardEntryCard.Meta>
            <div className="flex items-center gap-4">
              <LeaderboardEntryCard.Rank rank={entry.rank} />
              <LeaderboardEntryCard.Score score={entry.score} />
            </div>
            <LeaderboardEntryCard.Info
              language={entry.language}
              lines={entry.lines}
            />
          </LeaderboardEntryCard.Meta>
          <LeaderboardEntryCard.CodeSnippet codeLines={entry.codeLines} />
        </LeaderboardEntryCard.Root>
      ))}
    </div>
  );
}
