import type { HighlightedToken } from "@sulaf/ui/components/ui/code-block";

// `github-light` and `github-dark` colors under 4.5:1 on the code block background,
// each with a darker or lighter shade that passes.
const LIGHT: Record<string, string> = {
  "#6a737d": "#57606a",
  "#d73a49": "#bf2a39",
  "#e36209": "#a34700",
  "#22863a": "#1a6e2e",
};
const DARK: Record<string, string> = { "#6a737d": "#9198a1" };

export function withReadableColors(lines: HighlightedToken[][]): HighlightedToken[][] {
  return lines.map((line) =>
    line.map((token) => {
      const light = LIGHT[token.htmlStyle?.["--shiki-light"]?.toLowerCase() ?? ""];
      const dark = DARK[token.htmlStyle?.["--shiki-dark"]?.toLowerCase() ?? ""];
      if (!light && !dark) return token;
      return {
        ...token,
        htmlStyle: {
          ...token.htmlStyle,
          ...(light && { "--shiki-light": light }),
          ...(dark && { "--shiki-dark": dark }),
        },
      };
    }),
  );
}
