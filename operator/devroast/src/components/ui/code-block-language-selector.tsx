"use client";

import { cn } from "tailwind-variants";

interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
  languages: ReadonlyArray<{ readonly label: string; readonly value: string }>;
  className?: string;
}

export const CodeBlockLanguageSelector = ({
  value,
  onChange,
  languages,
  className,
}: LanguageSelectorProps) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "bg-transparent text-text-tertiary text-xs font-mono outline-none cursor-pointer hover:text-text-secondary transition-colors",
        className,
      )}
    >
      {languages.map((lang) => (
        <option key={lang.value} value={lang.value} className="bg-bg-input">
          {lang.label}
        </option>
      ))}
    </select>
  );
};
