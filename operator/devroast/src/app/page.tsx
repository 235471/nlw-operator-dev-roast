"use client";

import Link from "next/link";
import { useState } from "react";
import { CodeEditor } from "@/components/landing/code-editor";
import { LeaderboardPreview } from "@/components/landing/leaderboard-preview";
import { Toggle } from "@/components/ui/toggle";

export default function Home() {
  const [code, setCode] = useState("");
  const [roastMode, setRoastMode] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-text-primary">
      {/* Navbar */}
      <header className="flex items-center justify-between h-14 px-10 border-b border-border-primary bg-bg-page flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-xl text-accent-green">
            {">"}
          </span>
          <span className="font-mono font-medium text-lg text-text-primary">
            devroast
          </span>
        </div>
        <nav>
          <Link
            href="/leaderboard"
            className="font-mono text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            leaderboard
          </Link>
        </nav>
      </header>

      {/* Main */}
      <main className="flex flex-col items-center gap-8 px-10 pt-20 pb-0 w-full">
        {/* Hero title */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-4xl text-accent-green">
              $
            </span>
            <h1 className="font-mono font-bold text-4xl text-text-primary">
              paste your code. get roasted.
            </h1>
          </div>
          <p className="font-body text-sm text-text-secondary">
            {
              "// drop your code below and we'll rate it — brutally honest or full roast mode"
            }
          </p>
        </div>

        {/* Code editor */}
        <CodeEditor
          value={code}
          onChange={setCode}
          className="max-w-[780px] h-[360px]"
        />

        {/* Actions bar */}
        <div className="flex items-center justify-between w-full max-w-[780px]">
          <div className="flex items-center gap-4">
            <Toggle
              checked={roastMode}
              onCheckedChange={setRoastMode}
              label="roast mode"
            />
            <span className="font-body text-xs text-text-tertiary">
              {"// maximum sarcasm enabled"}
            </span>
          </div>
          <Link
            href="/results"
            className="inline-flex items-center font-mono text-sm font-medium bg-accent-green text-[#0A0A0A] px-6 py-2.5 hover:opacity-90 transition-opacity"
          >
            $ roast_my_code
          </Link>
        </div>

        {/* Footer hint */}
        <div className="flex items-center gap-6 font-body text-xs text-text-tertiary">
          <span>2,847 codes roasted</span>
          <span>·</span>
          <span>avg score: 4.2/10</span>
        </div>

        {/* Spacer */}
        <div className="h-16" />

        {/* Leaderboard preview */}
        <LeaderboardPreview />

        <div className="h-16" />
      </main>
    </div>
  );
}
