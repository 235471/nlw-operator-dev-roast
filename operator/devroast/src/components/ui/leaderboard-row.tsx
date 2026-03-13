import React from "react";
import { cn, tv, type VariantProps } from "tailwind-variants";

const leaderboardRowVariants = tv({
  slots: {
    root: "flex items-center gap-6 w-full px-5 py-4 border-b border-border-primary",
    rank: "font-mono text-[13px] text-text-tertiary w-10 shrink-0",
    score: "font-mono text-[13px] font-bold w-[60px] shrink-0",
    codePreview:
      "font-mono text-xs text-text-secondary flex-1 truncate min-w-0",
    lang: "font-mono text-xs text-text-tertiary w-[100px] text-right shrink-0",
  },
  variants: {
    scoreLevel: {
      low: {
        score: "text-accent-red",
      },
      medium: {
        score: "text-accent-amber",
      },
      high: {
        score: "text-accent-green",
      },
    },
  },
  defaultVariants: {
    scoreLevel: "low",
  },
});

type LeaderboardRowVariants = VariantProps<typeof leaderboardRowVariants>;

interface LeaderboardRowProps
  extends React.HTMLAttributes<HTMLDivElement>,
    LeaderboardRowVariants {
  rank: number | string;
  score: number | string;
  codePreview: string;
  language: string;
}

export const LeaderboardRow = React.forwardRef<
  HTMLDivElement,
  LeaderboardRowProps
>(
  (
    { rank, score, codePreview, language, scoreLevel, className, ...props },
    ref,
  ) => {
    const slots = leaderboardRowVariants({ scoreLevel });

    return (
      <div ref={ref} className={cn(slots.root(), className)} {...props}>
        <span className={slots.rank()}>#{rank}</span>
        <span className={slots.score()}>{score}</span>
        <span className={slots.codePreview()}>{codePreview}</span>
        <span className={slots.lang()}>{language}</span>
      </div>
    );
  },
);

LeaderboardRow.displayName = "LeaderboardRow";
