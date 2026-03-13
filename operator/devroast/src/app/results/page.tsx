import Link from "next/link";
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
      <header className="flex items-center justify-between h-14 px-10 border-b border-border-primary bg-bg-page flex-shrink-0">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-mono font-bold text-xl text-accent-green">
            {">"}
          </span>
          <span className="font-mono font-medium text-lg text-text-primary">
            devroast
          </span>
        </Link>
        <nav>
          <Link
            href="/leaderboard"
            className="font-mono text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            leaderboard
          </Link>
        </nav>
      </header>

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
