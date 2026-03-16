"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { createSubmission } from "@/app/actions/roast";
import { CodeEditor } from "@/components/landing/code-editor";
import { Toggle } from "@/components/ui/toggle";

export function RoastForm() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("typescript");
  const [roastMode, setRoastMode] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const canSubmit = code.length > 0 && code.length <= 3000;

  const handleSubmit = () => {
    if (!canSubmit || isPending) return;
    setError(null);

    startTransition(async () => {
      try {
        const { submissionId } = await createSubmission({ code, language });
        const tone = roastMode ? "sarcastic" : "cordial";
        router.push(`/results/${submissionId}?tone=${tone}`);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to submit code. Please try again.";
        setError(message);
      }
    });
  };

  return (
    <>
      <CodeEditor
        value={code}
        onChange={setCode}
        language={language}
        onLanguageChange={setLanguage}
        className="max-w-[780px] h-[400px]"
      />

      <div className="flex flex-col gap-2 w-full max-w-[780px]">
        <div className="flex items-center justify-between w-full">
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
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit || isPending}
            className={
              !canSubmit || isPending
                ? "inline-flex items-center font-mono text-sm font-medium bg-bg-surface text-text-tertiary px-6 py-2.5 cursor-not-allowed"
                : "inline-flex items-center font-mono text-sm font-medium bg-accent-green text-[#0A0A0A] px-6 py-2.5 hover:opacity-90 transition-opacity"
            }
          >
            {isPending ? "$ roasting..." : "$ roast_my_code"}
          </button>
        </div>
        {error ? (
          <span className="font-mono text-xs text-accent-red">{error}</span>
        ) : null}
      </div>
    </>
  );
}
