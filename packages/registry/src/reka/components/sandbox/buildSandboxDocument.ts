import { SCRIPT_END, STYLE_END } from "./regexp";
import type { SandboxFiles } from "./types";

// The backslash means nothing in a JavaScript or CSS string, and hides the tag from the parser.
const escapeTag = (tag: string) => `<\\${tag.slice(1)}`;

// Runs in the frame before the page, and sends its console to the sandbox. The braces keep its
// names from clashing with those of the page.
const BRIDGE = `
{
const format = (value) => {
  if (typeof value === "string") return value;
  if (value instanceof Error) return value.name + ": " + value.message;
  try { return JSON.stringify(value) ?? String(value); } catch { return String(value); }
};
const send = (level, values) =>
  parent.postMessage({ sandboxLog: { level, text: values.map(format).join(" ") } }, "*");
for (const level of ["log", "info", "debug", "warn", "error"]) {
  const original = console[level];
  console[level] = (...values) => { send(level, values); original(...values); };
}
addEventListener("error", (event) => send("error", [event.message]));
addEventListener("unhandledrejection", (event) => send("error", [event.reason]));
}
`;

/** One HTML document from the files: linked styles and scripts are put inline. */
export function buildSandboxDocument(files: SandboxFiles): string {
  const page = new DOMParser().parseFromString(files["index.html"] ?? "", "text/html");
  const find = (path: string | null) => {
    const name = path?.startsWith("./") ? path.slice(2) : path;
    return name && Object.hasOwn(files, name) ? files[name] : undefined;
  };

  for (const link of page.querySelectorAll('link[rel="stylesheet"]')) {
    const css = find(link.getAttribute("href"));
    if (css === undefined) continue;
    const style = page.createElement("style");
    style.textContent = css.replace(STYLE_END, escapeTag);
    const media = link.getAttribute("media");
    if (media) style.setAttribute("media", media);
    link.replaceWith(style);
  }

  for (const script of page.querySelectorAll("script[src]")) {
    const code = find(script.getAttribute("src"));
    if (code === undefined) continue;
    // An inline script cannot be deferred, so a deferred one moves to the end.
    const deferred = script.hasAttribute("defer");
    script.removeAttribute("src");
    script.removeAttribute("defer");
    script.textContent = code.replace(SCRIPT_END, escapeTag);
    if (deferred) page.body.append(script);
  }

  const bridge = page.createElement("script");
  bridge.textContent = BRIDGE;
  // A page with no background of its own is white, also in a dark app.
  const base = page.createElement("style");
  base.textContent = ":where(html) { background: white }";
  page.head.prepend(bridge, base);

  return `<!doctype html>\n${page.documentElement.outerHTML}`;
}
