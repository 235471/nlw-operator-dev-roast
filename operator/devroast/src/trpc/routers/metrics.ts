import { asc, eq, sql } from "drizzle-orm";
import { analyses, submissions } from "@/lib/db/schema";
import { createTRPCRouter, publicProcedure } from "../init";

export const metricsRouter = createTRPCRouter({
  getStats: publicProcedure.query(async ({ ctx }) => {
    // We get the total count of roasted codes and the average score
    const result = await ctx.db
      .select({
        totalRoasts: sql<number>`count(*)::int`,
        avgScore: sql<number>`avg(score)::real`,
      })
      .from(analyses);

    return {
      totalRoasts: result[0]?.totalRoasts ?? 0,
      avgScore: Number((result[0]?.avgScore ?? 0).toFixed(1)),
    };
  }),

  getShameLeaderboard: publicProcedure.query(async ({ ctx }) => {
    const results = await ctx.db
      .select({
        score: analyses.score,
        code: submissions.code,
        language: submissions.language,
      })
      .from(analyses)
      .innerJoin(submissions, eq(analyses.submissionId, submissions.id))
      .orderBy(asc(analyses.score))
      .limit(3);

    return results.map((result, index) => ({
      rank: index + 1,
      score: result.score,
      code: result.code,
      language: result.language,
    }));
  }),
});
