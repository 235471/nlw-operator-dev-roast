"use client";

import { useState } from "react";
import { AnalysisCard } from "@/components/ui/analysis-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { DiffLine } from "@/components/ui/diff-line";
import { LeaderboardRow } from "@/components/ui/leaderboard-row";
import { Navbar, NavLink } from "@/components/ui/navbar";
import { ScoreRing } from "@/components/ui/score-ring";
import { SectionTitle } from "@/components/ui/section-title";
import { Toggle } from "@/components/ui/toggle";

export default function ComponentsGallery() {
  const [roastMode, setRoastMode] = useState(true);

  const buttonVariants = [
    "primary",
    "secondary",
    "link",
    "ghost",
    "destructive",
  ] as const;
  const sizes = ["default", "sm", "lg"] as const;

  return (
    <div className="min-h-screen bg-bg-page">
      {/* Navbar */}
      <Navbar>
        <NavLink>leaderboard</NavLink>
      </Navbar>

      <div className="p-10 space-y-16 max-w-4xl mx-auto">
        <SectionTitle label="component_library" size="lg" />

        {/* ── Buttons ──────────────────────── */}
        <section className="space-y-6">
          <SectionTitle label="buttons" />
          <div className="space-y-6">
            {buttonVariants.map((variant) => (
              <div key={variant} className="space-y-3">
                <span className="font-mono text-xs text-text-tertiary">
                  {variant}
                </span>
                <div className="flex flex-wrap gap-4 items-center">
                  {sizes.map((size) => (
                    <Button
                      key={`${variant}-${size}`}
                      variant={variant}
                      size={size}
                    >
                      $ roast_my_code
                    </Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Toggle ───────────────────────── */}
        <section className="space-y-6">
          <SectionTitle label="toggle" />
          <div className="flex items-center gap-8">
            <Toggle
              checked={roastMode}
              onCheckedChange={setRoastMode}
              label="roast mode"
            />
            <Toggle checked={false} label="roast mode" />
          </div>
        </section>

        {/* ── Badges ───────────────────────── */}
        <section className="space-y-6">
          <SectionTitle label="badge_status" />
          <div className="flex items-center gap-6">
            <Badge severity="critical">critical</Badge>
            <Badge severity="warning">warning</Badge>
            <Badge severity="good">good</Badge>
            <Badge severity="critical" size="lg">
              needs_serious_help
            </Badge>
          </div>
        </section>

        {/* ── Analysis Card ────────────────── */}
        <section className="space-y-6">
          <SectionTitle label="cards" />
          <AnalysisCard.Root>
            <AnalysisCard.Header>
              <Badge severity="critical">critical</Badge>
            </AnalysisCard.Header>
            <AnalysisCard.Title>
              using var instead of const/let
            </AnalysisCard.Title>
            <AnalysisCard.Description>
              the var keyword is function-scoped rather than block-scoped, which
              can lead to unexpected behavior and bugs. modern javascript uses
              const for immutable bindings and let for mutable ones.
            </AnalysisCard.Description>
          </AnalysisCard.Root>
        </section>

        {/* ── Code Block ───────────────────── */}
        <section className="space-y-6">
          <SectionTitle label="code_block" />
          <CodeBlock.Root>
            <CodeBlock.Header>
              <CodeBlock.FileName>calculate.js</CodeBlock.FileName>
            </CodeBlock.Header>
            <CodeBlock.Body>
              <CodeBlock.Content
                lines={[
                  {
                    tokens: [
                      { text: "function ", color: "#A0A0A0" },
                      { text: "calculateTotal", color: "#FFC799" },
                      { text: "(items) {", color: "#A0A0A0" },
                    ],
                  },
                  {
                    tokens: [
                      { text: "  var ", color: "#A0A0A0" },
                      { text: "total", color: "#FFFFFF" },
                      { text: " = ", color: "#A0A0A0" },
                      { text: "0", color: "#FFC799" },
                      { text: ";", color: "#A0A0A0" },
                    ],
                  },
                  {
                    tokens: [
                      { text: "  for ", color: "#A0A0A0" },
                      { text: "(var ", color: "#A0A0A0" },
                      { text: "i", color: "#FFFFFF" },
                      { text: " = 0; i < ", color: "#A0A0A0" },
                      { text: "items.length", color: "#FFFFFF" },
                      { text: "; i++) {", color: "#A0A0A0" },
                    ],
                  },
                  {
                    tokens: [
                      { text: "    total ", color: "#FFFFFF" },
                      { text: "+= ", color: "#A0A0A0" },
                      { text: "items[i]", color: "#FFFFFF" },
                      { text: ";", color: "#A0A0A0" },
                    ],
                  },
                  {
                    tokens: [{ text: "  }", color: "#A0A0A0" }],
                  },
                ]}
              />
            </CodeBlock.Body>
          </CodeBlock.Root>
        </section>

        {/* ── Diff Lines ───────────────────── */}
        <section className="space-y-6">
          <SectionTitle label="diff_line" />
          <div className="flex flex-col w-full max-w-[560px]">
            <DiffLine type="removed" code="var total = 0;" />
            <DiffLine type="added" code="const total = 0;" />
            <DiffLine
              type="context"
              code="for (let i = 0; i < items.length; i++) {"
            />
          </div>
        </section>

        {/* ── Leaderboard Row ──────────────── */}
        <section className="space-y-6">
          <SectionTitle label="table_row" />
          <div className="flex flex-col w-full">
            <LeaderboardRow
              rank={1}
              score={2.1}
              codePreview="function calculateTotal(items) { var total = 0; ..."
              language="javascript"
              scoreLevel="low"
            />
            <LeaderboardRow
              rank={2}
              score={5.4}
              codePreview="const sum = arr.reduce((a, b) => a + b, 0);"
              language="typescript"
              scoreLevel="medium"
            />
            <LeaderboardRow
              rank={3}
              score={8.7}
              codePreview="def fibonacci(n): return n if n <= 1 else ..."
              language="python"
              scoreLevel="high"
            />
          </div>
        </section>

        {/* ── Score Ring ────────────────────── */}
        <section className="space-y-6">
          <SectionTitle label="score_ring" />
          <div className="flex items-center gap-10">
            <ScoreRing score={3.5} ringSize="default" />
            <ScoreRing score={7.2} ringSize="sm" />
          </div>
        </section>
      </div>
    </div>
  );
}
