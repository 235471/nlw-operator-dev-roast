"use server";

import { highlight } from "@/lib/highlight";

export async function getHighlightedCode(code: string, language: string) {
  try {
    const lines = await highlight(code, language);
    return { lines, error: null };
  } catch (error) {
    console.error("Highlight error:", error);
    return { lines: [], error: "Failed to highlight code" };
  }
}
