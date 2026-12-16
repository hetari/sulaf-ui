import type { KeyValuePair } from "./types";

type ParseOptions = { trim?: boolean; stripQuotes?: boolean };

const QUOTES = ["'", '"', "`"];

function unquote(text: string) {
  const first = text[0];
  return text.length > 1 && first && QUOTES.includes(first) && text.endsWith(first)
    ? text.slice(1, -1)
    : text;
}

/** Index of the first `:` that is not part of `://`, or -1. */
function bareColon(line: string) {
  for (let i = line.indexOf(":"); i >= 0; i = line.indexOf(":", i + 1)) {
    if (!line.startsWith("//", i + 1)) return i;
  }
  return -1;
}

/** Finds where the key ends: the first `=`, tab or `: `, else a bare `:`. */
function delimiterIndex(line: string) {
  const found = [line.indexOf("="), line.indexOf("\t"), line.indexOf(": ")].filter((i) => i > 0);
  return found.length ? Math.min(...found) : bareColon(line);
}

/** Reads `KEY=value`, `KEY: value` and tab separated lines. Other lines are skipped. */
export function parsePairs(text: string, { trim = true, stripQuotes = true }: ParseOptions = {}) {
  const pairs: Pick<KeyValuePair, "key" | "value">[] = [];

  for (const raw of text.replaceAll("\r\n", "\n").split("\n")) {
    let line = raw.trimStart();
    const indent = raw.slice(0, raw.length - line.length);
    if (!line.trim() || line.startsWith("#") || line.startsWith("//")) continue;
    if (line.startsWith("export ")) line = line.slice("export ".length).trimStart();

    const at = delimiterIndex(line);
    if (at < 0) continue;

    let key = line.slice(0, at);
    let value = line.slice(at + 1);
    if (line[at] === ":" && value.startsWith(" ")) value = value.slice(1);
    if (trim) {
      key = key.trim();
      value = value.trim();
    }
    if (stripQuotes) {
      key = unquote(key);
      value = unquote(value);
    }
    if (key) pairs.push({ key: trim ? key : indent + key, value });
  }

  return pairs;
}

export function createKeyValuePair(key = "", value = ""): KeyValuePair {
  return { id: Math.random().toString(36).slice(2, 10), key, value };
}
