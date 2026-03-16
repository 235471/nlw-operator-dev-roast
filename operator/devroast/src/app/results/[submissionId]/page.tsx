import { Suspense } from "react";
import { AnalysisContent } from "@/components/results/analysis-content";
import { RoastSkeleton } from "@/components/results/roast-skeleton";
import { Navbar, NavLink } from "@/components/ui/navbar";

export const dynamic = "force-dynamic";

interface ResultsPageProps {
  params: Promise<{
    submissionId: string;
  }>;
  searchParams?: Promise<{
    tone?: string;
  }>;
}

export default async function ResultsPage({
  params,
  searchParams,
}: ResultsPageProps) {
  const { submissionId } = await params;
  const resolvedSearchParams = await searchParams;
  const toneParam = resolvedSearchParams?.tone;
  const tone = toneParam === "sarcastic" ? "sarcastic" : "cordial";

  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-text-primary">
      <Navbar className="px-10 flex-shrink-0">
        <NavLink href="/leaderboard">leaderboard</NavLink>
      </Navbar>

      <main className="flex flex-col gap-10 px-20 py-10 w-full">
        <Suspense fallback={<RoastSkeleton />}>
          <AnalysisContent submissionId={submissionId} tone={tone} />
        </Suspense>
      </main>
    </div>
  );
}
