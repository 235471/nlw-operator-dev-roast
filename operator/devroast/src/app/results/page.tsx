import Link from "next/link";
import { Navbar, NavLink } from "@/components/ui/navbar";
import { AnalysisGrid } from "@/components/results/analysis-grid";
import { CodePreview } from "@/components/results/code-preview";
import { DiffSection } from "@/components/results/diff-section";
import { ScoreHero } from "@/components/results/score-hero";
import { MOCK_RESULT } from "@/lib/mock-data";

export default function ResultsPage() {
  // In production: fetch result by ID from searchParams or route param
  const result = MOCK_RESULT;

  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-text-primary">
      {/* Navbar */}
      <Navbar className="px-10 flex-shrink-0">
        <NavLink href="/leaderboard">leaderboard</NavLink>
      </Navbar>

      {/* Content */}
      <main className="flex flex-col gap-10 px-20 py-10 w-full">
        {/* Score hero */}
        <ScoreHero result={result} />

        {/* Divider */}
        <div className="h-px bg-border-primary w-full" />

        {/* Submitted code */}
        <CodePreview code={result.submittedCode} />

        {/* Divider */}
        <div className="h-px bg-border-primary w-full" />

        {/* Analysis grid */}
        <AnalysisGrid issues={result.issues} />

        {/* Divider */}
        <div className="h-px bg-border-primary w-full" />

        {/* Diff */}
        <DiffSection diff={result.diff} />
      </main>
    </div>
  );
}
