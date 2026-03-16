import { DiffLine } from "@/components/ui/diff-line";
import { SectionTitle } from "@/components/ui/section-title";
import type { RoastResult } from "@/lib/mock-data";

interface DiffSectionProps {
  diff: RoastResult["diff"];
}

export function DiffSection({ diff }: DiffSectionProps) {
  const entryKeyCounts = new Map<string, number>();

  return (
    <section className="flex flex-col gap-6 w-full">
      <SectionTitle label="suggested_fix" />
      <div className="border border-border-primary bg-bg-input w-full">
        {/* Diff header */}
        <div className="flex items-center h-10 px-4 border-b border-border-primary">
          <span className="font-mono text-xs font-medium text-text-secondary">
            {diff.filename}
          </span>
        </div>
        {/* Diff body */}
        <div className="flex flex-col py-1">
          {diff.entries.map((entry) => {
            const baseKey = `${entry.type}:${entry.code}`;
            const count = (entryKeyCounts.get(baseKey) ?? 0) + 1;
            entryKeyCounts.set(baseKey, count);
            const entryKey = `${baseKey}-${count}`;
            return (
              <DiffLine key={entryKey} type={entry.type} code={entry.code} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
