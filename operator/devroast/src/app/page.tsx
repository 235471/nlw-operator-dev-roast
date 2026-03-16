import Link from "next/link";
import { Suspense } from "react";
import {
  FooterStats,
  FooterStatsSkeleton,
} from "@/components/landing/footer-stats";
import {
  LeaderboardPreview,
  LeaderboardPreviewSkeleton,
} from "@/components/landing/leaderboard-preview";
import { RoastForm } from "@/components/landing/roast-form";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-text-primary">
      {/* Navbar */}
      <header className="flex items-center justify-between h-14 px-10 border-b border-border-primary bg-bg-page flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-xl text-accent-green">
            {">"}
          </span>
          <span className="font-mono font-medium text-lg text-text-primary">
            devroast
          </span>
        </div>
        <nav>
          <Link
            href="/leaderboard"
            className="font-mono text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            leaderboard
          </Link>
        </nav>
      </header>

      {/* Main */}
      <main className="flex flex-col items-center gap-8 px-10 pt-20 pb-0 w-full">
        {/* Hero title */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-4xl text-accent-green">
              $
            </span>
            <h1 className="font-mono font-bold text-4xl text-text-primary">
              paste your code. get roasted.
            </h1>
          </div>
          <p className="font-body text-sm text-text-secondary">
            {
              "// drop your code below and we'll rate it — brutally honest or full roast mode"
            }
          </p>
        </div>

        {/* Interactive Editor Form */}
        <RoastForm />

        {/* Footer hint */}
        <div className="flex items-center gap-6 font-body text-xs text-text-tertiary h-4">
          <Suspense fallback={<FooterStatsSkeleton />}>
            <FooterStats />
          </Suspense>
        </div>

        {/* Spacer */}
        <div className="h-16" />

        {/* Leaderboard preview */}
        <Suspense fallback={<LeaderboardPreviewSkeleton />}>
          <LeaderboardPreview />
        </Suspense>

        <div className="h-16" />
      </main>
    </div>
  );
}
