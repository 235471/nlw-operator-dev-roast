"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { submissions } from "@/lib/db/schema";
import { SUPPORTED_LANGUAGE_VALUES } from "@/lib/languages";

const submissionSchema = z.object({
  code: z
    .string()
    .min(1, "Code is required.")
    .max(3000, "Code must be 3000 characters or less.")
    .refine((value) => value.trim().length > 0, {
      message: "Code cannot be empty.",
    }),
  language: z.enum(SUPPORTED_LANGUAGE_VALUES),
});

export async function createSubmission(input: {
  code: string;
  language: string;
}) {
  const parsed = submissionSchema.safeParse(input);

  if (!parsed.success) {
    const message =
      parsed.error.issues[0]?.message ?? "Invalid submission data.";
    throw new Error(message);
  }

  try {
    const [row] = await db
      .insert(submissions)
      .values({
        code: parsed.data.code,
        language: parsed.data.language,
      })
      .returning({ id: submissions.id });

    if (!row?.id) {
      throw new Error("Failed to create submission.");
    }

    return { submissionId: row.id };
  } catch (error) {
    console.error("Create submission error:", error);
    throw new Error("Failed to submit code. Please try again.");
  }
}
