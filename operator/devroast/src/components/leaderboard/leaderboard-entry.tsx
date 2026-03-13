import React from "react";
import { cn } from "tailwind-variants";
import type { LeaderboardEntry } from "@/lib/mock-data";

// 1. Root Container
export const LeaderboardEntryRoot = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col border border-border-primary w-full",
        className,
      )}
      {...props}
    />
  );
});
LeaderboardEntryRoot.displayName = "LeaderboardEntryRoot";

// 2. Meta Container (Rank, Score, Info wrapper)
export const LeaderboardEntryMeta = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center justify-between h-12 px-5 border-b border-border-primary",
        className,
      )}
      {...props}
    />
  );
});
LeaderboardEntryMeta.displayName = "LeaderboardEntryMeta";

// 3. Rank
export const LeaderboardEntryRank = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { rank: number }
>(({ className, rank, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("flex items-center gap-1.5", className)}
      {...props}
    >
      <span className="font-mono text-xs text-text-tertiary">#</span>
      <span className="font-mono text-sm font-medium text-text-secondary">
        {rank}
      </span>
    </div>
  );
});
LeaderboardEntryRank.displayName = "LeaderboardEntryRank";

// 4. Score
export const LeaderboardEntryScore = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { score: number }
>(({ className, score, ...props }, ref) => {
  const scoreColor =
    score < 3
      ? "text-accent-red"
      : score < 6
        ? "text-accent-amber"
        : "text-accent-green";

  return (
    <div
      ref={ref}
      className={cn("flex items-center gap-1.5", className)}
      {...props}
    >
      <span className="font-mono text-xs text-text-tertiary">score</span>
      <span className={cn("font-mono text-sm font-bold", scoreColor)}>
        {score.toFixed(1)}
      </span>
    </div>
  );
});
LeaderboardEntryScore.displayName = "LeaderboardEntryScore";

// 5. Info (Language and Lines)
export const LeaderboardEntryInfo = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { language: string; lines: number }
>(({ className, language, lines, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("flex items-center gap-3", className)}
      {...props}
    >
      <span className="font-mono text-xs text-text-secondary">{language}</span>
      <span className="font-mono text-xs text-text-tertiary">
        {lines} lines
      </span>
    </div>
  );
});
LeaderboardEntryInfo.displayName = "LeaderboardEntryInfo";

// 6. Inline Code Snippet Viewer
export const LeaderboardEntryCodeSnippet = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    codeLines: LeaderboardEntry["codeLines"];
  }
>(({ className, codeLines, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("flex overflow-hidden h-[120px] bg-bg-input", className)}
      {...props}
    >
      {/* Line numbers */}
      <div className="flex flex-col items-end bg-bg-surface border-r border-border-primary px-2.5 py-3.5 select-none flex-shrink-0 w-10">
        {codeLines.map((_, i) => (
          <span
            key={String(i + 1)}
            className="font-mono text-xs text-text-tertiary leading-[1.4rem]"
          >
            {i + 1}
          </span>
        ))}
      </div>
      {/* Code content */}
      <div className="flex flex-col gap-1.5 py-3.5 px-4 overflow-hidden">
        {codeLines.map((line, i) => (
          <div key={String(i)} className="flex items-center flex-wrap">
            {line.tokens.map((token, j) => (
              <span
                key={String(j)}
                className="font-mono text-xs leading-none whitespace-pre"
                style={token.color ? { color: token.color } : undefined}
              >
                {token.text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});
LeaderboardEntryCodeSnippet.displayName = "LeaderboardEntryCodeSnippet";

export const LeaderboardEntryCard = {
  Root: LeaderboardEntryRoot,
  Meta: LeaderboardEntryMeta,
  Rank: LeaderboardEntryRank,
  Score: LeaderboardEntryScore,
  Info: LeaderboardEntryInfo,
  CodeSnippet: LeaderboardEntryCodeSnippet,
};
