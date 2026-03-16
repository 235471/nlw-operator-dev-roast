export const SUPPORTED_LANGUAGE_VALUES = [
  "typescript",
  "javascript",
  "python",
  "rust",
  "go",
  "java",
  "cpp",
  "csharp",
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGE_VALUES)[number];

export const SUPPORTED_LANGUAGES = [
  { label: "TypeScript", value: "typescript" },
  { label: "JavaScript", value: "javascript" },
  { label: "Python", value: "python" },
  { label: "Rust", value: "rust" },
  { label: "Go", value: "go" },
  { label: "Java", value: "java" },
  { label: "C++", value: "cpp" },
  { label: "C#", value: "csharp" },
] as const;
