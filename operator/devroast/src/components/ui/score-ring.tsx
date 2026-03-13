"use client";

import React from "react";
import { cn, tv, type VariantProps } from "tailwind-variants";

const scoreRingVariants = tv({
  slots: {
    root: "relative flex items-center justify-center",
    svg: "absolute inset-0",
    center: "flex flex-col items-center justify-center gap-0.5",
    scoreText: "font-mono font-bold text-text-primary leading-none",
    denomText: "font-mono text-text-tertiary leading-none",
  },
  variants: {
    ringSize: {
      sm: {
        root: "w-[120px] h-[120px]",
        scoreText: "text-[32px]",
        denomText: "text-xs",
      },
      default: {
        root: "w-[180px] h-[180px]",
        scoreText: "text-[48px]",
        denomText: "text-base",
      },
      lg: {
        root: "w-[240px] h-[240px]",
        scoreText: "text-[64px]",
        denomText: "text-lg",
      },
    },
  },
  defaultVariants: {
    ringSize: "default",
  },
});

type ScoreRingVariants = VariantProps<typeof scoreRingVariants>;

interface ScoreRingProps
  extends React.HTMLAttributes<HTMLDivElement>,
    ScoreRingVariants {
  score: number;
  maxScore?: number;
}

/**
 * Returns the color stop based on a 0-10 score.
 * 0-3.3 → red, 3.3-6.6 → amber, 6.6-10 → green
 */
function getScoreColor(score: number): string {
  if (score <= 3.3) return "var(--color-accent-red)";
  if (score <= 6.6) return "var(--color-accent-amber)";
  return "var(--color-accent-green)";
}

const RING_SIZES: Record<string, number> = {
  sm: 120,
  default: 180,
  lg: 240,
};

export const ScoreRing = React.forwardRef<HTMLDivElement, ScoreRingProps>(
  (
    { score, maxScore = 10, ringSize = "default", className, ...props },
    ref,
  ) => {
    const slots = scoreRingVariants({ ringSize });
    const size = RING_SIZES[ringSize ?? "default"];
    const strokeWidth = 4;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const progress = Math.min(score / maxScore, 1);
    const dashOffset = circumference * (1 - progress);
    const accentColor = getScoreColor(score);

    return (
      <div ref={ref} className={cn(slots.root(), className)} {...props}>
        <svg
          className={slots.svg()}
          viewBox={`0 0 ${size} ${size}`}
          fill="none"
          role="img"
        >
          <title>{`Score: ${score} out of ${maxScore}`}</title>
          {/* Background ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--color-border-primary)"
            strokeWidth={strokeWidth}
          />
          {/* Progress arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={accentColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
        </svg>

        <div className={slots.center()}>
          <span className={slots.scoreText()}>{score}</span>
          <span className={slots.denomText()}>/{maxScore}</span>
        </div>
      </div>
    );
  },
);

ScoreRing.displayName = "ScoreRing";
