// ── Shared types ────────────────────────────────────────────────────────────

export type Severity = "critical" | "warning" | "good";

import type { CodeToken, CodeLine } from "@/components/ui/code-block";
export type { CodeToken, CodeLine };

export type AnalysisIssue = {
  severity: Severity;
  title: string;
  description: string;
};

export type DiffEntry = {
  type: "context" | "removed" | "added";
  code: string;
};

export type LeaderboardEntry = {
  rank: number;
  score: number;
  language: string;
  lines: number;
  codeLines: CodeLine[];
};

export type RoastResult = {
  score: number;
  verdict: string;
  roastQuote: string;
  language: string;
  lines: number;
  submittedCode: CodeLine[];
  issues: AnalysisIssue[];
  diff: {
    filename: string;
    entries: DiffEntry[];
  };
};

// ── Mock roast result ────────────────────────────────────────────────────────

export const MOCK_RESULT: RoastResult = {
  score: 3.5,
  verdict: "needs_serious_help",
  roastQuote:
    '"this code looks like it was written during a power outage... in 2005."',
  language: "javascript",
  lines: 16,
  submittedCode: [
    {
      tokens: [
        { text: "function", color: "var(--color-syn-keyword)" },
        { text: " calculateTotal", color: "var(--color-syn-function)" },
        { text: "(items) {", color: "var(--color-syn-operator)" },
      ],
    },
    {
      tokens: [
        { text: "  var", color: "var(--color-syn-keyword)" },
        { text: " total", color: "var(--color-syn-variable)" },
        { text: " = ", color: "var(--color-syn-operator)" },
        { text: "0", color: "var(--color-syn-number)" },
        { text: ";", color: "var(--color-syn-operator)" },
      ],
    },
    {
      tokens: [
        { text: "  for", color: "var(--color-syn-keyword)" },
        { text: " (", color: "var(--color-syn-operator)" },
        { text: "var", color: "var(--color-syn-keyword)" },
        { text: " i", color: "var(--color-syn-variable)" },
        { text: " = ", color: "var(--color-syn-operator)" },
        { text: "0", color: "var(--color-syn-number)" },
        {
          text: "; i < items.length; i++) {",
          color: "var(--color-syn-operator)",
        },
      ],
    },
    {
      tokens: [
        {
          text: "    total = total + items[i].price;",
          color: "var(--color-syn-operator)",
        },
      ],
    },
    { tokens: [{ text: "  }", color: "var(--color-syn-operator)" }] },
    { tokens: [{ text: " ", color: "var(--color-syn-operator)" }] },
    {
      tokens: [
        { text: "  if", color: "var(--color-syn-keyword)" },
        { text: " (total > ", color: "var(--color-syn-operator)" },
        { text: "100", color: "var(--color-syn-number)" },
        { text: ") {", color: "var(--color-syn-operator)" },
      ],
    },
    {
      tokens: [
        { text: "    console", color: "var(--color-syn-variable)" },
        { text: ".log", color: "var(--color-syn-function)" },
        { text: "(", color: "var(--color-syn-operator)" },
        { text: '"discount applied"', color: "var(--color-syn-string)" },
        { text: ");", color: "var(--color-syn-operator)" },
      ],
    },
    {
      tokens: [
        { text: "    total = total * ", color: "var(--color-syn-operator)" },
        { text: "0.9", color: "var(--color-syn-number)" },
        { text: ";", color: "var(--color-syn-operator)" },
      ],
    },
    { tokens: [{ text: "  }", color: "var(--color-syn-operator)" }] },
    { tokens: [{ text: " ", color: "var(--color-syn-operator)" }] },
    {
      tokens: [
        {
          text: "  // TODO: handle tax calculation",
          color: "var(--color-syn-comment)",
        },
      ],
    },
    {
      tokens: [
        {
          text: "  // TODO: handle currency conversion",
          color: "var(--color-syn-comment)",
        },
      ],
    },
    { tokens: [{ text: " ", color: "var(--color-syn-operator)" }] },
    {
      tokens: [
        { text: "  return", color: "var(--color-syn-keyword)" },
        { text: " total;", color: "var(--color-syn-operator)" },
      ],
    },
    { tokens: [{ text: "}", color: "var(--color-syn-operator)" }] },
  ],
  issues: [
    {
      severity: "critical",
      title: "using var instead of const/let",
      description:
        "var is function-scoped and causes unpredictable hoisting bugs. Use const for immutable and let for mutable bindings.",
    },
    {
      severity: "warning",
      title: "imperative loop pattern",
      description:
        "Use array methods like reduce() or forEach() for clarity. An explicit for-loop with var i is a red flag in modern javascript.",
    },
    {
      severity: "good",
      title: "else/entry conversion",
      description:
        "Good intent with the discount logic but mixing business logic with calculation makes this untestable.",
    },
    {
      severity: "critical",
      title: "single responsibility",
      description:
        "Function does three things: summing, discounting, and logging. Split into pure functions for testability.",
    },
  ],
  diff: {
    filename: "your_code.ts → improved_code.ts",
    entries: [
      { type: "context", code: "function calculateTotal(items) {" },
      { type: "removed", code: "  var total = 0;" },
      { type: "removed", code: "  for (var i = 0; i < items.length; i++) {" },
      { type: "removed", code: "    total = total + items[i].price;" },
      { type: "removed", code: "  }" },
      {
        type: "added",
        code: "  const total = items.reduce((sum, item) => sum + item.price, 0);",
      },
      { type: "context", code: "  return Math.round(total * 100) / 100;" },
      { type: "context", code: "}" },
    ],
  },
};

// ── Mock leaderboard entries ──────────────────────────────────────────────────

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    score: 1.2,
    language: "javascript",
    lines: 3,
    codeLines: [
      {
        tokens: [
          { text: "eval(userInput);", color: "var(--color-syn-function)" },
          {
            text: " // living life on the edge",
            color: "var(--color-syn-comment)",
          },
        ],
      },
      {
        tokens: [
          { text: "document.write(data);", color: "var(--color-syn-function)" },
        ],
      },
      {
        tokens: [
          { text: "// trust me bro", color: "var(--color-syn-comment)" },
        ],
      },
    ],
  },
  {
    rank: 2,
    score: 1.8,
    language: "typescript",
    lines: 2,
    codeLines: [
      {
        tokens: [
          {
            text: "if (x == true) { return true; }",
            color: "var(--color-syn-operator)",
          },
        ],
      },
      {
        tokens: [
          {
            text: "else { return false; }",
            color: "var(--color-syn-operator)",
          },
        ],
      },
    ],
  },
  {
    rank: 3,
    score: 2.1,
    language: "sql",
    lines: 2,
    codeLines: [
      {
        tokens: [
          {
            text: "SELECT * FROM users WHERE id = '",
            color: "var(--color-syn-keyword)",
          },
          { text: "' + userId;", color: "var(--color-syn-string)" },
        ],
      },
      {
        tokens: [
          {
            text: "-- TODO: add authentication",
            color: "var(--color-syn-comment)",
          },
        ],
      },
    ],
  },
  {
    rank: 4,
    score: 2.3,
    language: "dart",
    lines: 3,
    codeLines: [
      { tokens: [{ text: "catch (e) {}", color: "var(--color-syn-keyword)" }] },
      { tokens: [{ text: "// it's fine", color: "var(--color-syn-comment)" }] },
    ],
  },
  {
    rank: 5,
    score: 2.6,
    language: "javascript",
    lines: 3,
    codeLines: [
      {
        tokens: [
          {
            text: 'const msg = "you"+"are"+"awesome";',
            color: "var(--color-syn-string)",
          },
        ],
      },
      {
        tokens: [
          {
            text: "// template literals? never heard of them",
            color: "var(--color-syn-comment)",
          },
        ],
      },
    ],
  },
  {
    rank: 6,
    score: 3.1,
    language: "java",
    lines: 15,
    codeLines: [
      {
        tokens: [
          {
            text: "public class EnterpriseFizzBuzzFactory {",
            color: "var(--color-syn-keyword)",
          },
        ],
      },
      {
        tokens: [
          {
            text: "    public static void main(String[] args) {",
            color: "var(--color-syn-keyword)",
          },
        ],
      },
      {
        tokens: [
          {
            text: "        for (int i = 1; i <= 100; i++) {",
            color: "var(--color-syn-keyword)",
          },
        ],
      },
      {
        tokens: [
          {
            text: "            if (i % 15 == 0) {",
            color: "var(--color-syn-keyword)",
          },
        ],
      },
      {
        tokens: [
          {
            text: '                System.out.println("FizzBuzz");',
            color: "var(--color-syn-string)",
          },
        ],
      },
      {
        tokens: [
          {
            text: "            } else if (i % 3 == 0) {",
            color: "var(--color-syn-keyword)",
          },
        ],
      },
      {
        tokens: [
          {
            text: '                System.out.println("Fizz");',
            color: "var(--color-syn-string)",
          },
        ],
      },
      {
        tokens: [
          {
            text: "            } else if (i % 5 == 0) {",
            color: "var(--color-syn-keyword)",
          },
        ],
      },
      {
        tokens: [
          {
            text: '                System.out.println("Buzz");',
            color: "var(--color-syn-string)",
          },
        ],
      },
      {
        tokens: [
          { text: "            } else {", color: "var(--color-syn-keyword)" },
        ],
      },
      {
        tokens: [
          {
            text: "                System.out.println(i);",
            color: "var(--color-syn-string)",
          },
        ],
      },
      {
        tokens: [{ text: "            }", color: "var(--color-syn-keyword)" }],
      },
      { tokens: [{ text: "        }", color: "var(--color-syn-keyword)" }] },
      { tokens: [{ text: "    }", color: "var(--color-syn-keyword)" }] },
      { tokens: [{ text: "}", color: "var(--color-syn-keyword)" }] },
    ],
  },
];
