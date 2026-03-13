import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { SectionTitle } from "@/components/ui/section-title";

const exampleCodeLines = [
  {
    tokens: [
      { text: "function", color: "#C678DD" },
      { text: " " },
      { text: "calculateTotal", color: "#61AFEF" },
      { text: "(items) {" },
    ],
  },
  {
    tokens: [
      { text: "  let", color: "#C678DD" },
      { text: " total = " },
      { text: "0", color: "#D19A66" },
      { text: ";" },
    ],
  },
  {
    tokens: [
      { text: "  for", color: "#C678DD" },
      { text: " (" },
      { text: "var", color: "#C678DD" },
      { text: " i = " },
      { text: "0", color: "#D19A66" },
      { text: "; i < items.length; i++) {" },
    ],
  },
  {
    tokens: [{ text: "    total += items[i].price;" }],
  },
  {
    tokens: [{ text: "  }" }],
  },
  {
    tokens: [{ text: "  return", color: "#C678DD" }, { text: " total;" }],
  },
  {
    tokens: [{ text: "}" }],
  },
];

export function Hero() {
  return (
    <section className="flex flex-col items-center text-center space-y-8">
      <div className="space-y-4">
        <SectionTitle
          label="drop your code below"
          size="lg"
          className="justify-center"
        />
        <p className="text-text-secondary font-body max-w-2xl mx-auto">
          {/* // we&apos;ll rate it — brutally honest or full roast mode. Upload */}
          your mess and let our IA expose your technical debt.
        </p>
      </div>

      <div className="w-full max-w-3xl pt-8 relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-accent-green/20 to-accent-cyan/20 blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <CodeBlock.Root className="relative shadow-2xl">
          <CodeBlock.Header>
            <CodeBlock.FileName>messy-component.ts</CodeBlock.FileName>
          </CodeBlock.Header>
          <CodeBlock.Body>
            <CodeBlock.Content lines={exampleCodeLines} />
          </CodeBlock.Body>
        </CodeBlock.Root>
      </div>

      <div className="pt-8 flex gap-4">
        <Button size="lg">Start Roasting</Button>
        <Button size="lg" variant="secondary">
          View Ranking
        </Button>
      </div>
    </section>
  );
}
