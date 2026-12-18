import { readdirSync } from "node:fs";

import { MD_EXT_RE, ORDER_PREFIX_RE } from "../regexp/surface";

/** `01.inputs` -> `inputs`: Nuxt Content drops the order prefix from paths. */
export const stripOrder = (segment: string) => segment.replace(ORDER_PREFIX_RE, "");

/** `components/inputs/mask-input.md` (relative to `content/docs/`) -> `/docs/components/inputs/mask-input`. */
export function pagePath(file: string): string {
  const segments = file.replace(MD_EXT_RE, "").split("/").map(stripOrder);
  if (segments.at(-1) === "index") segments.pop();
  return ["/docs", ...segments].join("/");
}

/** Every Markdown page under `content/docs/`, as paths relative to it, sorted. */
export function listPages(docsDir: string): string[] {
  return readdirSync(docsDir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".md"))
    .sort();
}

/**
 * Pages moved into a category or family folder keep their old flat URL as a redirect:
 * `/docs/components/mask-input` -> `/docs/components/inputs/mask-input`.
 */
export function flatRedirects(docsDir: string): Record<string, string> {
  const pages = listPages(docsDir);
  const taken = new Set(pages.map(pagePath));
  const redirects: Record<string, string> = {};
  for (const file of pages) {
    const segments = file.split("/");
    if (segments.length < 3 || segments.at(-1) === "index.md") continue;
    const flat = pagePath(`${segments[0]}/${segments.at(-1)}`);
    if (!taken.has(flat) && !(flat in redirects)) redirects[flat] = pagePath(file);
  }
  return redirects;
}
