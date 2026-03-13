import { createTRPCRouter, publicProcedure } from "../init";
import { analyses } from "@/lib/db/schema";
import { sql } from "drizzle-orm";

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
});
