import { CodeBlock } from "@/components/ui/code-block";
import { SectionTitle } from "@/components/ui/section-title";
import type { RoastResult } from "@/lib/mock-data";

interface CodePreviewProps {
  code: RoastResult["submittedCode"];
}

export function CodePreview({ code }: CodePreviewProps) {
  return (
    <section className="flex flex-col gap-4 w-full">
      <SectionTitle label="your_submission" />
      <CodeBlock.Root>
        <CodeBlock.Header>
          <CodeBlock.FileName>submitted_code.js</CodeBlock.FileName>
        </CodeBlock.Header>
        <CodeBlock.Body>
          <CodeBlock.Content lines={code} />
        </CodeBlock.Body>
      </CodeBlock.Root>
    </section>
  );
}
