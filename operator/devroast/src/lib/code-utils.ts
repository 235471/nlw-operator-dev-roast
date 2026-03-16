import type { CodeLine } from "@/components/ui/code-block";

/** Converts raw text into plain CodeLine[] as a no-highlight fallback. */
export function plainTextLines(code: string): CodeLine[] {
  return code.split("\n").map((line) => ({
    tokens: [{ text: line || " " }],
  }));
}

/** Generates unique stable keys for code lines based on their tokens. */
export function buildCodeLineKeys(lines: CodeLine[]): string[] {
  const counts = new Map<string, number>();
  return lines.map((line) => {
    const signature = line.tokens
      .map((token) => `${token.text}:${token.color ?? ""}`)
      .join("");
    const count = (counts.get(signature) ?? 0) + 1;
    counts.set(signature, count);
    return `${signature}-${count}`;
  });
}
