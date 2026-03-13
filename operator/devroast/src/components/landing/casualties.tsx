import { AnalysisCard } from "@/components/ui/analysis-card";
import { Badge } from "@/components/ui/badge";
import { SectionTitle } from "@/components/ui/section-title";

export function Casualties() {
  return (
    <section className="space-y-12">
      <div className="space-y-2">
        <SectionTitle label="recent casualties" />
        <h2 className="text-2xl font-bold font-mono">Top Roasts of the Day</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnalysisCard.Root>
          <AnalysisCard.Header>
            <Badge severity="critical">BRUTAL</Badge>
          </AnalysisCard.Header>
          <AnalysisCard.Title>Memory Leak Extravaganza</AnalysisCard.Title>
          <AnalysisCard.Description>
            This useEffect has more dependencies than a toxic relationship.
            You&apos;re basically mining bitcoin in the user&apos;s browser at
            this point.
          </AnalysisCard.Description>
        </AnalysisCard.Root>

        <AnalysisCard.Root>
          <AnalysisCard.Header>
            <Badge severity="warning">WARNING</Badge>
          </AnalysisCard.Header>
          <AnalysisCard.Title>
            The &apos;Any&apos; Enthusiast
          </AnalysisCard.Title>
          <AnalysisCard.Description>
            Using &apos;any&apos; everywhere defeats the purpose of TypeScript.
            Might as well write it in COBOL if you hate type safety this much.
          </AnalysisCard.Description>
        </AnalysisCard.Root>
      </div>
    </section>
  );
}
