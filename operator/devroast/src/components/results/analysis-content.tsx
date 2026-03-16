"use client";

import { AnalysisGrid } from "@/components/results/analysis-grid";
import { CodePreview } from "@/components/results/code-preview";
import { DiffSection } from "@/components/results/diff-section";
import { ScoreHero } from "@/components/results/score-hero";
import type { RoastTone } from "@/lib/analysis";
import { useTRPC } from "@/trpc/client";

interface AnalysisContentProps {
  submissionId: string;
  tone?: RoastTone;
}

export function AnalysisContent({ submissionId, tone }: AnalysisContentProps) {
  const trpc = useTRPC();
  const { data, error, refetch, isFetching } =
    trpc.analysis.performAnalysis.useQuery(
      { submissionId, tone },
      {
        suspense: true,
        retry: false,
      },
    );

  if (!data || error) {
    return (
      <div className="flex flex-col gap-4 border border-border-primary bg-bg-surface px-6 py-5">
        <div className="font-mono text-sm text-accent-red">analysis_failed</div>
        <p className="font-body text-sm text-text-secondary">
          {error?.message ??
            "We couldn't analyze this submission right now. Please try again."}
        </p>
        <div>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className={
              isFetching
                ? "font-mono text-xs text-text-tertiary border border-border-primary px-4 py-2 cursor-not-allowed"
                : "font-mono text-xs text-text-secondary border border-border-primary px-4 py-2 hover:border-border-focus hover:text-text-primary transition-colors"
            }
          >
            {isFetching ? "$ retrying..." : "$ retry"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <ScoreHero result={data} />

      <div className="h-px bg-border-primary w-full" />

      <CodePreview code={data.submittedCode} />

      <div className="h-px bg-border-primary w-full" />

      <AnalysisGrid issues={data.issues} />

      <div className="h-px bg-border-primary w-full" />

      <DiffSection diff={data.diff} />
    </>
  );
}
