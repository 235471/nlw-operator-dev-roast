import { Button } from "@/components/ui/button";
import { LeaderboardRow } from "@/components/ui/leaderboard-row";
import { SectionTitle } from "@/components/ui/section-title";

export function ShameGallery() {
  return (
    <section className="space-y-12 pb-20">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <SectionTitle label="shame gallery" />
          <h2 className="text-2xl font-bold font-mono">Worst Rated Snippets</h2>
        </div>
        <Button variant="link" className="text-accent-green">
          View All Ranking -{">"}
        </Button>
      </div>

      <div className="border border-border-primary rounded-lg overflow-hidden bg-bg-surface">
        <LeaderboardRow
          rank="01"
          score="1.2/10"
          codePreview="const data = eval(userInput); // living life on the edge"
          language="javascript"
          scoreLevel="low"
        />
        <LeaderboardRow
          rank="02"
          score="2.5/10"
          codePreview="while(true) { console.log('I am a genius'); }"
          language="javascript"
          scoreLevel="low"
        />
        <LeaderboardRow
          rank="03"
          score="3.8/10"
          codePreview="if (x == true) { return true } else { return false }"
          language="typescript"
          scoreLevel="low"
        />
      </div>
    </section>
  );
}
