import {
  type BundledLanguage,
  type BundledTheme,
  type Highlighter,
  createHighlighter,
} from "shiki";

export interface CodeToken {
  text: string;
  color?: string;
}

export interface CodeLine {
  tokens: CodeToken[];
}

// Module-level singleton – avoids re-creating the expensive WASM highlighter on
// every request and keeps latency low for subsequent calls.
let highlighterPromise: Promise<Highlighter> | null = null;

function getOrCreateHighlighter(lang: BundledLanguage): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["one-dark-pro"],
      langs: [lang],
    });
  }
  return highlighterPromise;
}

export async function highlight(
  code: string,
  lang: string,
): Promise<CodeLine[]> {
  const bundledLang = lang as BundledLanguage;
  const highlighter = await getOrCreateHighlighter(bundledLang);

  // Dynamically load the language if it wasn't part of the initial bundle.
  const loadedLangs = highlighter.getLoadedLanguages();
  if (!loadedLangs.includes(bundledLang)) {
    await highlighter.loadLanguage(bundledLang);
  }

  const tokens = highlighter.codeToTokens(code, {
    lang: bundledLang,
    theme: "one-dark-pro" as BundledTheme,
  });

  return tokens.tokens.map((line) => ({
    tokens: line.map((token) => ({
      text: token.content,
      color: token.color,
    })),
  }));
}
