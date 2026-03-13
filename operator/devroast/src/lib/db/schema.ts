import {
  integer,
  jsonb,
  pgEnum,
  pgTable,
  real,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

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
  issues: jsonb("issues").$type<any[]>().notNull(),
  diff: jsonb("diff").$type<any>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
