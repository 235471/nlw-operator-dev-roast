import { eq, sql } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type * as schema from "./schema";
import { analyses, submissions } from "./schema";

type Db = PostgresJsDatabase<typeof schema>;

export type LeaderboardRow = {
  score: number;
  code: string;
  language: string;
};

export const getLeaderboardBaseQuery = (db: Db) =>
  db
    .select({
      score: analyses.score,
      code: submissions.code,
      language: submissions.language,
    })
    .from(analyses)
    .innerJoin(submissions, eq(analyses.submissionId, submissions.id));

export const getLeaderboardCount = (db: Db) =>
  db
    .select({ totalCount: sql<number>`count(*)::int` })
    .from(analyses)
    .innerJoin(submissions, eq(analyses.submissionId, submissions.id));

export const mapLeaderboardRows = (rows: LeaderboardRow[], rankOffset = 0) =>
  rows.map((row, index) => ({
    rank: rankOffset + index + 1,
    ...row,
  }));
