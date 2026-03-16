import { asc, desc, sql } from "drizzle-orm";
import { z } from "zod";
import {
  getLeaderboardBaseQuery,
  getLeaderboardCount,
  mapLeaderboardRows,
} from "@/lib/db/queries";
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
    const results = await getLeaderboardBaseQuery(ctx.db)
      .orderBy(asc(analyses.score))
      .limit(3);

    return mapLeaderboardRows(results);
  }),

  getLeaderboardPage: publicProcedure
    .input(
      z
        .object({
          page: z.number().int().min(1).optional(),
          pageSize: z.number().int().min(1).max(100).optional(),
        })
        .optional(),
    )
    .query(async ({ ctx, input }) => {
      const page = input?.page ?? 1;
      const pageSize = input?.pageSize ?? 20;

      const offset = (page - 1) * pageSize;
      const [{ totalCount }] = await getLeaderboardCount(ctx.db);

      const results = await getLeaderboardBaseQuery(ctx.db)
        .orderBy(
          desc(submissions.createdAt),
          desc(analyses.createdAt),
          desc(analyses.id),
        )
        .limit(pageSize)
        .offset(offset);

      return {
        items: mapLeaderboardRows(results, offset),
        totalCount,
        page,
        pageSize,
      };
    }),
});
