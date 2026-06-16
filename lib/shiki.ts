import { createHighlighter, type Highlighter } from "shiki"

let highlighter: Highlighter | null = null

export async function getHighlighter(): Promise<Highlighter> {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ["github-dark", "github-light"],
      langs: ["tsx", "bash", "typescript"],
    })
  }
  return highlighter
}

export async function highlight(
  code: string,
  lang: "tsx" | "bash" | "typescript" = "tsx",
  theme: "dark" | "light" = "dark"
): Promise<string> {
  const hl = await getHighlighter()
  return hl.codeToHtml(code, {
    lang,
    theme: theme === "dark" ? "github-dark" : "github-light",
  })
}
