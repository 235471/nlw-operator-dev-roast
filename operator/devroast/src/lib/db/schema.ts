import {
  jsonb,
  pgEnum,
  pgTable,
  real,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

type AnalysisIssue = {
  severity: "critical" | "warning" | "good";
  title: string;
  description: string;
};

type DiffEntry = {
  type: "context" | "removed" | "added";
  code: string;
};

type AnalysisDiff = {
  filename: string;
  entries: DiffEntry[];
};

export const programmingLanguageEnum = pgEnum("programming_language", [
  "typescript",
  "python",
  "javascript",
  "rust",
  "go",
  "java",
  "cpp",
  "csharp",
]);

export const submissions = pgTable("submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: text("code").notNull(),
  language: programmingLanguageEnum("language").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const analyses = pgTable("analyses", {
  id: uuid("id").primaryKey().defaultRandom(),
  submissionId: uuid("submission_id").references(() => submissions.id, {
    onDelete: "cascade",
  }),
  score: real("score").notNull(),
  verdict: text("verdict").notNull(),
  roastQuote: text("roast_quote").notNull(),
  issues: jsonb("issues").$type<AnalysisIssue[]>().notNull(),
  diff: jsonb("diff").$type<AnalysisDiff>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
