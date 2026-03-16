import React from "react";
import { cn, tv } from "tailwind-variants";
import { CodeBlockLanguageSelector } from "./code-block-language-selector";

const codeBlockVariants = tv({
  slots: {
    root: "flex flex-col border border-border-primary bg-bg-input overflow-hidden w-full max-w-[560px]",
    header: "flex items-center h-10 px-4 border-b border-border-primary gap-3",
    headerDots: "flex items-center gap-3",
    dot: "block h-2.5 w-2.5 rounded-full",
    spacer: "flex-1",
    fileName: "font-mono text-xs text-text-tertiary",
    body: "flex w-full",
    lineNumbers:
      "flex flex-col gap-1.5 py-3 px-2.5 bg-bg-surface border-r border-border-primary w-10 shrink-0",
    lineNumber: "font-mono text-[13px] text-text-tertiary text-right",
    codeLines: "flex flex-col gap-1.5 p-3 flex-1 overflow-x-auto",
    codeLine: "flex gap-1 whitespace-pre",
  },
});

export interface CodeToken {
  text: string;
  color?: string;
}

export interface CodeLine {
  tokens: CodeToken[];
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

// 1. Root Container
export const CodeBlockRoot = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const slots = codeBlockVariants();
  return <div ref={ref} className={cn(slots.root(), className)} {...props} />;
});
CodeBlockRoot.displayName = "CodeBlockRoot";

// 2. Header (Mac traffic lights)
export const CodeBlockHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const slots = codeBlockVariants();
  return (
    <div ref={ref} className={cn(slots.header(), className)} {...props}>
      <div className={slots.headerDots()}>
        <span className={cn(slots.dot(), "bg-accent-red")} />
        <span className={cn(slots.dot(), "bg-accent-amber")} />
        <span className={cn(slots.dot(), "bg-accent-green")} />
      </div>
      <span className={slots.spacer()} />
      {children}
    </div>
  );
});
CodeBlockHeader.displayName = "CodeBlockHeader";

// 3. FileName
export const CodeBlockFileName = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  const slots = codeBlockVariants();
  return (
    <span ref={ref} className={cn(slots.fileName(), className)} {...props} />
  );
});
CodeBlockFileName.displayName = "CodeBlockFileName";

// 4. Body Container
export const CodeBlockBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const slots = codeBlockVariants();
  return <div ref={ref} className={cn(slots.body(), className)} {...props} />;
});
CodeBlockBody.displayName = "CodeBlockBody";

// 5. Code Content (Lines & Line Numbers)
interface CodeBlockContentProps extends React.HTMLAttributes<HTMLDivElement> {
  lines: CodeLine[];
}

export const CodeBlockContent = React.forwardRef<
  HTMLDivElement,
  CodeBlockContentProps
>(({ lines = [], className, ...props }, ref) => {
  const slots = codeBlockVariants();
  const lineKeys = buildCodeLineKeys(lines);

  return (
    <div ref={ref} className={cn("flex w-full", className)} {...props}>
      {/* Line Numbers */}
      <div className={slots.lineNumbers()}>
        {lines.map((_, i) => (
          <span key={`ln-${lineKeys[i]}`} className={slots.lineNumber()}>
            {i + 1}
          </span>
        ))}
      </div>

      {/* Code Lines */}
      <div className={slots.codeLines()}>
        {lines.map((line, i) => {
          const lineKey = lineKeys[i];
          let tokenOffset = 0;
          return (
            <div key={`cl-${lineKey}`} className={slots.codeLine()}>
              {line.tokens.map((token) => {
                const tokenKey = `t-${lineKey}-${tokenOffset}`;
                tokenOffset += token.text.length;
                return (
                  <span
                    key={tokenKey}
                    style={{ color: token.color }}
                    className="font-mono text-[13px]"
                  >
                    {token.text}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
});
CodeBlockContent.displayName = "CodeBlockContent";

export const CodeBlock = {
  Root: CodeBlockRoot,
  Header: CodeBlockHeader,
  FileName: CodeBlockFileName,
  Body: CodeBlockBody,
  Content: CodeBlockContent,
  LanguageSelector: CodeBlockLanguageSelector,
};
