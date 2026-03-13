"use client";

import { useState } from "react";
import Link from "next/link";
import { CodeEditor } from "@/components/landing/code-editor";
import { Toggle } from "@/components/ui/toggle";

export function RoastForm() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("typescript");
  const [roastMode, setRoastMode] = useState(true);

  return (
    <>
      <CodeEditor
        value={code}
        onChange={setCode}
        language={language}
        onLanguageChange={setLanguage}
        className="max-w-[780px] h-[400px]"
      />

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
        {code.length === 0 || code.length > 3000 ? (
          <span className="inline-flex items-center font-mono text-sm font-medium bg-bg-surface text-text-tertiary px-6 py-2.5 cursor-not-allowed">
            $ roast_my_code
          </span>
        ) : (
          <Link
            href="/results"
            className="inline-flex items-center font-mono text-sm font-medium bg-accent-green text-[#0A0A0A] px-6 py-2.5 hover:opacity-90 transition-opacity"
          >
            $ roast_my_code
          </Link>
        )}
      </div>
    </>
  );
}
