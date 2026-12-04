export type ArticleBlock =
  | { type: "heading"; level: 2 | 3; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

/**
 * Lightweight, dependency-free article parser.
 * Supports `## heading`, `### heading`, `- list item` and `> quote` blocks.
 * Everything else becomes a paragraph separated by a blank line.
 */
export function parseArticle(content: string): ArticleBlock[] {
  const chunks = content
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  let headingIndex = 0;
  const blocks: ArticleBlock[] = [];

  for (const chunk of chunks) {
    const lines = chunk.split("\n").map((line) => line.trim());

    if (lines[0]?.startsWith("### ")) {
      headingIndex += 1;
      blocks.push({
        type: "heading",
        level: 3,
        text: lines[0].slice(4),
        id: `heading-${headingIndex}`,
      });
      continue;
    }

    if (lines[0]?.startsWith("## ")) {
      headingIndex += 1;
      blocks.push({
        type: "heading",
        level: 2,
        text: lines[0].slice(3),
        id: `heading-${headingIndex}`,
      });
      continue;
    }

    if (lines.every((line) => line.startsWith("- "))) {
      blocks.push({ type: "list", items: lines.map((line) => line.slice(2)) });
      continue;
    }

    if (lines.every((line) => line.startsWith("> "))) {
      blocks.push({ type: "quote", text: lines.map((line) => line.slice(2)).join(" ") });
      continue;
    }

    blocks.push({ type: "paragraph", text: lines.join(" ") });
  }

  return blocks;
}

export function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
