import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { TRPCError } from "@trpc/server";
import { generateText, Output } from "ai";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import {
  analysisOutputSchema,
  roastToneSchema,
  type RoastResult,
  type RoastTone,
} from "@/lib/analysis";
import { plainTextLines } from "@/lib/code-utils";
import { analyses, submissions } from "@/lib/db/schema";
import { highlight } from "@/lib/highlight";
import { createTRPCRouter, publicProcedure } from "../init";
import { ANALYSIS_MODEL, SYSTEM_PROMPT_TEMPLATE } from "../modelConfig";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

function buildUserPrompt(code: string, language: string) {
  return `Language: ${language}\n\nCode:\n${code}`;
}

function buildSystemPrompt(tone: RoastTone) {
  return SYSTEM_PROMPT_TEMPLATE.replace("{tone}", tone);
}

export const analysisRouter = createTRPCRouter({
  performAnalysis: publicProcedure
    .input(
      z.object({
        submissionId: z.string().uuid(),
        tone: roastToneSchema.optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const tone: RoastTone = input.tone ?? "cordial";
      const [submission] = await ctx.db
        .select({
          code: submissions.code,
          language: submissions.language,
        })
        .from(submissions)
        .where(eq(submissions.id, input.submissionId))
        .limit(1);

      if (!submission) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Submission not found.",
        });
      }

      const [existingAnalysis] = await ctx.db
        .select({
          score: analyses.score,
          verdict: analyses.verdict,
          roastQuote: analyses.roastQuote,
          issues: analyses.issues,
          diff: analyses.diff,
        })
        .from(analyses)
        .where(eq(analyses.submissionId, input.submissionId))
        .orderBy(desc(analyses.createdAt))
        .limit(1);

      let analysis = existingAnalysis;

      if (!analysis) {
        try {
          const { output } = await generateText({
            model: google(ANALYSIS_MODEL),
            output: Output.object({
              schema: analysisOutputSchema,
            }),
            system: buildSystemPrompt(tone),
            prompt: buildUserPrompt(submission.code, submission.language),
          });

          const parsed = analysisOutputSchema.parse(output);
          const normalizedScore = Number(parsed.score.toFixed(1));

          analysis = {
            ...parsed,
            score: normalizedScore,
          };

          await ctx.db.insert(analyses).values({
            submissionId: input.submissionId,
            score: analysis.score,
            verdict: analysis.verdict,
            roastQuote: analysis.roastQuote,
            issues: analysis.issues,
            diff: analysis.diff,
          });
        } catch (error) {
          console.error("Analysis error:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to analyze the submission. Please retry.",
          });
        }
      }

      if (!analysis) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Analysis unavailable.",
        });
      }

      let submittedCode: RoastResult["submittedCode"] = [];
      try {
        submittedCode = await highlight(submission.code, submission.language);
      } catch {
        submittedCode = plainTextLines(submission.code);
      }

      const result: RoastResult = {
        score: analysis.score,
        verdict: analysis.verdict,
        roastQuote: analysis.roastQuote,
        issues: analysis.issues,
        diff: analysis.diff,
        language: submission.language,
        lines: submittedCode.length,
        submittedCode,
      };

      return result;
    }),
});
