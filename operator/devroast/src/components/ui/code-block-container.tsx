"use client";

import { useCallback, useEffect, useState } from "react";
import { getHighlightedCode } from "@/app/actions/highlight";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import type { CodeLine } from "./code-block";
import { CodeBlock } from "./code-block";

interface CodeBlockContainerProps {
  code: string;
  initialLanguage?: string;
  fileName?: string;
}

/** Converts raw text into plain CodeLine[] as a no-highlight fallback. */
function plainTextLines(code: string): CodeLine[] {
  return code.split("\n").map((line) => ({
    tokens: [{ text: line || " " }],
  }));
}

export const CodeBlockContainer = ({
  code,
  initialLanguage = "typescript",
  fileName,
}: CodeBlockContainerProps) => {
  const [language, setLanguage] = useState(initialLanguage);
  const [lines, setLines] = useState<CodeLine[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHighlightedCode = useCallback(
    async (codeToHighlight: string, lang: string) => {
      setIsLoading(true);
      const { lines: highlightedLines, error } = await getHighlightedCode(
        codeToHighlight,
        lang,
      );

      // If the server action failed or returned nothing, fall back to plain text
      if (error || highlightedLines.length === 0) {
        setLines(plainTextLines(codeToHighlight));
      } else {
        setLines(highlightedLines);
      }

      setIsLoading(false);
    },
    [],
  );

  useEffect(() => {
    fetchHighlightedCode(code, language);
  }, [code, language, fetchHighlightedCode]);

  return (
    <CodeBlock.Root>
      <CodeBlock.Header>
        {fileName && <CodeBlock.FileName>{fileName}</CodeBlock.FileName>}
        <div className="flex-1" />
        <CodeBlock.LanguageSelector
          value={language}
          onChange={setLanguage}
          languages={SUPPORTED_LANGUAGES}
        />
      </CodeBlock.Header>
      <CodeBlock.Body>
        {isLoading ? (
          <div className="p-4 text-text-tertiary font-mono text-xs">
            Loading...
          </div>
        ) : (
          <CodeBlock.Content lines={lines} />
        )}
      </CodeBlock.Body>
    </CodeBlock.Root>
  );
};
