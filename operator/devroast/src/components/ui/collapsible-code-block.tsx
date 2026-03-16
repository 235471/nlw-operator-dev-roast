"use client";

import React, { useState, useRef, useLayoutEffect } from "react";
import * as Collapsible from "@radix-ui/react-collapsible";
import { ChevronDown, ChevronUp } from "lucide-react";
import { CodeBlock, type CodeLine } from "@/components/ui/code-block";
import { cn } from "tailwind-variants";

interface CollapsibleCodeBlockProps {
  codeLines: CodeLine[];
  collapsedMaxHeight?: string;
  className?: string;
}

export function CollapsibleCodeBlock({
  codeLines,
  collapsedMaxHeight = "h-[120px]",
  className,
}: CollapsibleCodeBlockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsible, setIsCollapsible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Threshold for collapsing (matching h-[120px])
  const THRESHOLD = 120;

  // Fallback for empty code
  if (!codeLines || codeLines.length === 0) {
    return null;
  }

  useLayoutEffect(() => {
    if (contentRef.current) {
      // Check if the scroll height exceeds the threshold
      const hasOverflow = contentRef.current.scrollHeight > THRESHOLD;
      setIsCollapsible(hasOverflow);
    }
  }, [codeLines]);

  return (
    <Collapsible.Root
      open={isOpen}
      onOpenChange={setIsOpen}
      className={cn(
        "flex flex-col border border-border-primary w-full bg-bg-input",
        className,
      )}
      disabled={!isCollapsible}
    >
      <div
        ref={contentRef}
        className={cn(
          "overflow-hidden transition-all duration-200",
          !isOpen && isCollapsible && collapsedMaxHeight,
        )}
      >
        <CodeBlock.Root className="max-w-none border-none rounded-none !bg-transparent">
          <CodeBlock.Content lines={codeLines} className="bg-transparent" />
        </CodeBlock.Root>
      </div>

      {isCollapsible && (
        <Collapsible.Trigger asChild>
          <button
            type="button"
            className="flex items-center justify-center w-full py-2 bg-bg-surface border-t border-border-primary text-text-tertiary hover:text-text-secondary hover:bg-bg-input transition-colors font-mono text-xs"
          >
            {isOpen ? (
              <>
                <ChevronUp className="w-3.5 h-3.5 mr-1.5" />
                <span>collapse_code</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5 mr-1.5" />
                <span>expand_full_code</span>
              </>
            )}
          </button>
        </Collapsible.Trigger>
      )}
    </Collapsible.Root>
  );
}
