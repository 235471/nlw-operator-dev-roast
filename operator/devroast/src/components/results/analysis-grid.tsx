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

  const rowKeyCounts = new Map<string, number>();
  const getIssueKeyBase = (issue: RoastResult["issues"][number]) =>
    `${issue.severity}:${issue.title}:${issue.description}`;
  const getRowKey = (row: RoastResult["issues"]) => {
    const signature = row.map(getIssueKeyBase).join("|") || "empty";
    const count = (rowKeyCounts.get(signature) ?? 0) + 1;
    rowKeyCounts.set(signature, count);
    return `${signature}-${count}`;
  };

  return (
    <section className="flex flex-col gap-6 w-full">
      <SectionTitle label="detailed_analysis" />
      <div className="flex flex-col gap-5 w-full">
        {rows.map((row) => {
          const rowKey = getRowKey(row);
          const issueKeyCounts = new Map<string, number>();
          return (
            <div key={rowKey} className="flex gap-5 w-full">
              {row.map((issue) => {
                const baseKey = getIssueKeyBase(issue);
                const count = (issueKeyCounts.get(baseKey) ?? 0) + 1;
                issueKeyCounts.set(baseKey, count);
                const issueKey = `${baseKey}-${count}`;
                return (
                  <AnalysisCard.Root
                    key={issueKey}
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
