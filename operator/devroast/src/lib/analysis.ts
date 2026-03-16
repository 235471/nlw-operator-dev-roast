import { z } from "zod";
import type { CodeLine } from "@/components/ui/code-block";

const severitySchema = z.enum(["critical", "warning", "good"]);
export const roastToneSchema = z.enum(["cordial", "sarcastic"]);

export type Severity = z.infer<typeof severitySchema>;
export type RoastTone = z.infer<typeof roastToneSchema>;

export const analysisIssueSchema = z.object({
  severity: severitySchema,
  title: z.string().min(1),
  description: z.string().min(1),
});

export type AnalysisIssue = z.infer<typeof analysisIssueSchema>;

export const diffEntrySchema = z.object({
  type: z.enum(["context", "removed", "added"]),
  code: z.string().min(1),
});

export type DiffEntry = z.infer<typeof diffEntrySchema>;

export const analysisDiffSchema = z.object({
  filename: z.string().min(1),
  entries: z.array(diffEntrySchema).min(1),
});

export type AnalysisDiff = z.infer<typeof analysisDiffSchema>;

export const analysisOutputSchema = z.object({
  score: z.number().min(0).max(10),
  verdict: z.string().min(1),
  roastQuote: z.string().min(1),
  issues: z.array(analysisIssueSchema).min(1),
  diff: analysisDiffSchema,
});

export type AnalysisOutput = z.infer<typeof analysisOutputSchema>;

export type RoastResult = AnalysisOutput & {
  language: string;
  lines: number;
  submittedCode: CodeLine[];
};
