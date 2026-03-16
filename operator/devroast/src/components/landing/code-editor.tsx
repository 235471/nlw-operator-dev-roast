"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { getHighlightedCode } from "@/app/actions/highlight";
import type { CodeLine } from "@/components/ui/code-block";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  onLanguageChange: (lang: string) => void;
  placeholder?: string;
  className?: string;
}

/** Convert raw text into unhighlighted CodeLine[] (fallback). */
function plainTextLines(code: string): CodeLine[] {
  return code.split("\n").map((line) => ({
    tokens: [{ text: line || " " }],
  }));
}

function buildTextLineKeys(lines: string[]): string[] {
  const counts = new Map<string, number>();
  return lines.map((line) => {
    const count = (counts.get(line) ?? 0) + 1;
    counts.set(line, count);
    return `${line}-${count}`;
  });
}

function buildCodeLineKeys(lines: CodeLine[]): string[] {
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

export function CodeEditor({
  value,
  onChange,
  language,
  onLanguageChange,
  placeholder = "// paste your code here...",
  className,
}: CodeEditorProps) {
  const textareaId = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLDivElement>(null);

  const [highlightedLines, setHighlightedLines] = useState<CodeLine[]>([]);

  // ——————————————————————————————————————————————————
  // Debounced highlighting via server action
  // ——————————————————————————————————————————————————
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const requestHighlight = useCallback((code: string, lang: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      if (!code) {
        setHighlightedLines([]);
        return;
      }
      try {
        const { lines, error } = await getHighlightedCode(code, lang);
        if (error || lines.length === 0) {
          setHighlightedLines(plainTextLines(code));
        } else {
          setHighlightedLines(lines);
        }
      } catch {
        setHighlightedLines(plainTextLines(code));
      }
    }, 300);
  }, []);

  useEffect(() => {
    requestHighlight(value, language);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [value, language, requestHighlight]);

  // ——————————————————————————————————————————————————
  // Keep scroll positions in sync between textarea and highlight layer
  // ——————————————————————————————————————————————————
  const syncScroll = () => {
    if (textareaRef.current && preRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  // Line numbers
  const rawLines = value ? value.split("\n") : [""];
  const lineKeys = buildTextLineKeys(rawLines);
  const highlightedLineKeys = buildCodeLineKeys(highlightedLines);

  return (
    <div
      className={`flex flex-col border border-border-primary bg-bg-input overflow-hidden w-full${className ? ` ${className}` : ""}`}
    >
      {/* Terminal chrome header */}
      <div className="flex items-center h-10 px-4 border-b border-border-primary gap-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="block h-3 w-3 rounded-full bg-[#EF4444]" />
          <span className="block h-3 w-3 rounded-full bg-[#F59E0B]" />
          <span className="block h-3 w-3 rounded-full bg-[#10B981]" />
        </div>

        <div className="flex-1" />

        {/* Language selector */}
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="bg-transparent text-text-tertiary text-xs font-mono outline-none cursor-pointer hover:text-text-secondary transition-colors"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value} className="bg-bg-input">
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      {/* Editor body */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Line numbers */}
        <div
          aria-hidden="true"
          className="flex flex-col items-end bg-bg-surface border-r border-border-primary px-3 py-4 select-none flex-shrink-0 w-12 overflow-hidden"
        >
          {rawLines.map((_, i) => (
            <span
              key={`ln-${lineKeys[i]}`}
              className="font-mono text-xs text-text-tertiary leading-5"
            >
              {i + 1}
            </span>
          ))}
        </div>

        {/* Code area: highlighted layer + transparent textarea stacked */}
        <div className="relative flex-1 overflow-hidden">
          {/* Highlighted pre layer (read-only, behind the textarea) */}
          <div
            ref={preRef}
            aria-hidden="true"
            className="absolute inset-0 overflow-auto p-4 pointer-events-none"
          >
            {highlightedLines.length > 0
              ? highlightedLines.map((line, i) => {
                  const lineKey = highlightedLineKeys[i];
                  let tokenOffset = 0;
                  return (
                    <div
                      key={`hl-${lineKey}`}
                      className="whitespace-pre font-mono text-xs leading-5"
                    >
                      {line.tokens.map((token) => {
                        const tokenKey = `t-${lineKey}-${tokenOffset}`;
                        tokenOffset += token.text.length;
                        return (
                          <span key={tokenKey} style={{ color: token.color }}>
                            {token.text}
                          </span>
                        );
                      })}
                    </div>
                  );
                })
              : value
                ? // Fallback: plain text while waiting for the first highlight
                  rawLines.map((line, i) => (
                    <div
                      key={`pt-${lineKeys[i]}`}
                      className="whitespace-pre font-mono text-xs leading-5 text-text-primary"
                    >
                      {line || " "}
                    </div>
                  ))
                : null}
          </div>

          {/* Transparent textarea (editable, on top) – the caret is visible */}
          <label htmlFor={textareaId} className="sr-only">
            Code input
          </label>
          <textarea
            ref={textareaRef}
            id={textareaId}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            placeholder={placeholder}
            spellCheck={false}
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            className="absolute inset-0 w-full h-full resize-none bg-transparent font-mono text-xs text-transparent caret-text-primary leading-5 p-4 outline-none placeholder:text-text-tertiary z-10"
          />
        </div>
      </div>

      {/* Editor footer: Character counter */}
      <div className="flex items-center justify-end h-8 px-4 border-t border-border-primary bg-bg-surface flex-shrink-0">
        <span
          className={`font-mono text-xs ${
            value.length > 3000 ? "text-accent-red" : "text-text-tertiary"
          }`}
        >
          {value.length} / 3000
        </span>
      </div>
    </div>
  );
}
