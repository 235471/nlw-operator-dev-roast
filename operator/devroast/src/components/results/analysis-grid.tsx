import { AnalysisCard } from "@/components/ui/analysis-card";
import { Badge } from "@/components/ui/badge";
import { SectionTitle } from "@/components/ui/section-title";
import type { RoastResult } from "@/lib/mock-data";

interface AnalysisGridProps {
  issues: RoastResult["issues"];
}

export function AnalysisGrid({ issues }: AnalysisGridProps) {
  // Chunk issues into rows of 2
  const rows: (typeof issues)[] = [];
  for (let i = 0; i < issues.length; i += 2) {
    rows.push(issues.slice(i, i + 2));
  }

  return (
    <section className="flex flex-col gap-6 w-full">
      <SectionTitle label="detailed_analysis" />
      <div className="flex flex-col gap-5 w-full">
        {rows.map((row, rowIndex) => {
          return (
            <div key={rowIndex} className="flex gap-5 w-full">
              {row.map((issue, issueIndex) => {
                return (
                  <AnalysisCard.Root
                    key={issueIndex}
                    className="flex-1 max-w-none"
                  >
                    <AnalysisCard.Header>
                      <Badge severity={issue.severity}>{issue.severity}</Badge>
                    </AnalysisCard.Header>
                    <AnalysisCard.Title>{issue.title}</AnalysisCard.Title>
                    <AnalysisCard.Description>
                      {issue.description}
                    </AnalysisCard.Description>
                  </AnalysisCard.Root>
                );
              })}
              {/* Fill empty slot if odd number */}
              {row.length === 1 && <div className="flex-1" />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
