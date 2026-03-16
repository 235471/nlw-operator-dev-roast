import { faker } from "@faker-js/faker";
import { count } from "drizzle-orm";
import { db } from "./index";
import { analyses, programmingLanguageEnum, submissions } from "./schema";

/** Helper to generate code chunks imitating realistic structures */
function generateMockCode(
  lang: string,
  quality: "good" | "mid" | "bad",
): string {
  if (lang === "typescript" || lang === "javascript") {
    if (quality === "bad") {
      return `var _this = this;\nfunction doSomething(x) {\n  if(x == true) {\n    return true;\n  }\n  else {\n    return false;\n  }\n}\ndoSomething(1);`;
    }
    if (quality === "mid") {
      return `const fetchData = async () => {\n  let data;\n  await fetch('/api').then(r => r.json()).then(d => data = d);\n  return data;\n};`;
    }
    return `export const calculateTotal = (items: { price: number }[]) => {\n  return items.reduce((sum, item) => sum + item.price, 0);\n};`;
  }

  if (lang === "python") {
    if (quality === "bad") {
      return `def do_something(x):\n  if x == True:\n    return True\n  else:\n    return False\nprint do_something(1)`;
    }
    return `def fetch_data():\n    import requests\n    response = requests.get('/api')\n    return response.json()`;
  }

  // Generic fallback for other languages
  if (quality === "bad") {
    return `// Too complicated\nfunction main() {\n  var temp = 1;\n  while(true) { temp++; if(temp>10) break; }\n}`;
  }
  return `// Good implementation\nfunction main() {\n  return execute_process();\n}`;
}

const BAD_ROASTS = [
  "This code makes me want to uninstall my browser.",
  "Did you write this with your elbows?",
  "I've seen more elegant code written in Malbolge.",
  "This is why we can't have nice things.",
  "You've managed to turn O(1) into O(NOPE).",
];

const MID_ROASTS = [
  "It works, but my grandmother could optimize it.",
  "Not terrible, just aggressively mediocre.",
  "It's like eating plain toast: it gets the job done but brings no joy.",
  "You Googled this and picked the second answer, didn't you?",
];

const GOOD_ROASTS = [
  "I'm trying to roast this but it's actually... acceptable?",
  "Okay, show-off. We get it, you know how to write clean code.",
  "I was ready to unleash hell, but this is decent. I'm disappointed in you.",
  "Fine. It's clean. Are you happy now?",
];

const ISSUES = [
  {
    severity: "critical" as const,
    title: "Memory Leak Potential",
    description: "You are not cleaning up event listeners.",
  },
  {
    severity: "warning" as const,
    title: "Magic Numbers",
    description: "Extract this raw integer into a named constant.",
  },
  {
    severity: "critical" as const,
    title: "O(n^3) Complexity",
    description: "Three nested loops? Have mercy on the CPU.",
  },
  {
    severity: "warning" as const,
    title: "Poor Naming",
    description: "Variable 'x' tells me nothing about its purpose.",
  },
  {
    severity: "good" as const,
    title: "Clean Abstraction",
    description: "Nice job extracting this logic into a reusable function.",
  },
];

async function seed() {
  console.log("🌱 Starting database seed...");

  // Check if we already have data
  const existingSubmissions = await db
    .select({ count: count() })
    .from(submissions);
  if (existingSubmissions[0].count > 0) {
    console.log("⚠️ Database already has data. Clearing first...");
    await db.delete(submissions);
  }

  const generatedSubmissions = [];
  const generatedAnalyses = [];

  for (let i = 0; i < 100; i++) {
    const quality = faker.helpers.arrayElement(["bad", "mid", "good"] as const);
    const language = faker.helpers.arrayElement(
      programmingLanguageEnum.enumValues,
    );
    const code = generateMockCode(language, quality);

    // 1. Create submission
    const submissionId = faker.string.uuid();
    generatedSubmissions.push({
      id: submissionId,
      code,
      language,
      createdAt: faker.date.recent({ days: 30 }),
    });

    // 2. Determine roast data depending on quality
    let score: number;
    let verdict: string;
    let roastQuote: string;

    if (quality === "bad") {
      score = faker.number.float({ min: 0.5, max: 3.5, fractionDigits: 1 });
      verdict = "burn_it_with_fire";
      roastQuote = faker.helpers.arrayElement(BAD_ROASTS);
    } else if (quality === "mid") {
      score = faker.number.float({ min: 4.0, max: 6.9, fractionDigits: 1 });
      verdict = "needs_work";
      roastQuote = faker.helpers.arrayElement(MID_ROASTS);
    } else {
      score = faker.number.float({ min: 7.0, max: 9.9, fractionDigits: 1 });
      verdict = "actually_decent";
      roastQuote = faker.helpers.arrayElement(GOOD_ROASTS);
    }

    // Grab 1 to 3 random issues
    const numIssues = faker.number.int({ min: 1, max: 3 });
    const issues = faker.helpers.arrayElements(ISSUES, numIssues);

    // Create a mock diff
    const diff = {
      filename: "submission -> improved",
      entries: [
        { type: "context" as const, code: "// Context line before" },
        { type: "removed" as const, code: "- Removed bad code" },
        { type: "added" as const, code: "+ Added good code" },
        { type: "context" as const, code: "// Context line after" },
      ],
    };

    generatedAnalyses.push({
      submissionId,
      score,
      verdict,
      roastQuote,
      issues,
      diff,
      createdAt: faker.date.recent({ days: 30 }),
    });
  }

  // Insert in chunks to avoid overwhelming the DB connection
  const chunkSize = 20;

  console.log("📦 Inserting submissions...");
  for (let i = 0; i < generatedSubmissions.length; i += chunkSize) {
    const chunk = generatedSubmissions.slice(i, i + chunkSize);
    await db.insert(submissions).values(chunk);
  }

  console.log("🔥 Inserting analyses...");
  for (let i = 0; i < generatedAnalyses.length; i += chunkSize) {
    const chunk = generatedAnalyses.slice(i, i + chunkSize);
    await db.insert(analyses).values(chunk);
  }

  console.log("✅ Seeding complete! Inserted 100 random roasts.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
