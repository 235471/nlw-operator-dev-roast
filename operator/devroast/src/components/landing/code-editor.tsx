"use client";

import { useId } from "react";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function CodeEditor({
  value,
  onChange,
  placeholder = "// paste your code here...",
  className,
}: CodeEditorProps) {
  const textareaId = useId();
  const lines = value ? value.split("\n") : [];
  const lineCount = Math.max(lines.length, 1);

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
      </div>

      {/* Editor body */}
      <div className="flex flex-1 min-h-[320px] overflow-auto">
        {/* Line numbers */}
        <div
          aria-hidden="true"
          className="flex flex-col items-end bg-bg-surface border-r border-border-primary px-3 py-4 select-none flex-shrink-0 w-12"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <span
              key={String(i + 1)}
              className="font-mono text-xs text-text-tertiary leading-5"
            >
              {i + 1}
            </span>
          ))}
        </div>

        {/* Textarea */}
        <label htmlFor={textareaId} className="sr-only">
          Code input
        </label>
        <textarea
          id={textareaId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          spellCheck={false}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          className="flex-1 resize-none bg-transparent font-mono text-xs text-text-primary leading-5 p-4 outline-none placeholder:text-text-tertiary"
        />
      </div>
    </div>
  );
}
