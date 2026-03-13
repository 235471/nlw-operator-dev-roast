interface LeaderboardHeroProps {
  totalSubmissions: number;
  avgScore: number;
}

export function LeaderboardHero({
  totalSubmissions,
  avgScore,
}: LeaderboardHeroProps) {
  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Title row */}
      <div className="flex items-center gap-3">
        <span className="font-mono font-bold text-4xl text-accent-green">
          {">"}
        </span>
        <h1 className="font-mono font-bold text-4xl text-text-primary">
          shame_leaderboard
        </h1>
      </div>

      {/* Subtitle */}
      <p className="font-body text-sm text-text-secondary">
        {"// the most roasted code on the internet"}
      </p>

      {/* Stats row */}
      <div className="flex items-center gap-2 font-body text-xs text-text-tertiary">
        <span>{totalSubmissions.toLocaleString()} submissions</span>
        <span>·</span>
        <span>avg score: {avgScore.toFixed(1)}/10</span>
      </div>
    </div>
  );
}
