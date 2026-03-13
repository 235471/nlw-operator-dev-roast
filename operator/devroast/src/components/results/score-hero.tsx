import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import type { RoastResult } from "@/lib/mock-data";

interface ScoreHeroProps {
  result: RoastResult;
}

export function ScoreHero({ result }: ScoreHeroProps) {
  const verdictSeverity =
    result.score < 4 ? "critical" : result.score < 7 ? "warning" : "good";

  return (
    <div className="flex items-center gap-12 w-full">
      {/* Score ring */}
      <ScoreRing score={result.score} ringSize="default" />

      {/* Roast summary */}
      <div className="flex flex-col gap-4 flex-1 min-w-0">
        {/* Verdict badge */}
        <Badge severity={verdictSeverity}>{`verdict: ${result.verdict}`}</Badge>

        {/* Roast quote */}
        <p className="font-body text-xl leading-relaxed text-text-primary">
          {result.roastQuote}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-4 font-mono text-xs text-text-tertiary">
          <span>lang: {result.language}</span>
          <span>·</span>
          <span>{result.lines} lines</span>
        </div>

        {/* Share row */}
        <div>
          <button
            type="button"
            className="font-mono text-xs text-text-secondary border border-border-primary px-4 py-2 hover:border-border-focus hover:text-text-primary transition-colors"
          >
            $ share_roast
          </button>
        </div>
      </div>
    </div>
  );
}
