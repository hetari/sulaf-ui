import { queryWords, wordScore } from "~~/shared/utils/word-score";

import type {
  AgentIndexEntry,
  AgentItem,
} from "../../../../packages/registry/scripts/agent-schema";

/** `packages/registry/dist/docs/agent`, shipped in the server build (`nitro.serverAssets`). */
const read = async <T>(name: string) =>
  (await useStorage("assets:registry").getItem(`agent/${name}.json`)) as T | null;

export async function listAgentItems(): Promise<AgentIndexEntry[]> {
  const index = await read<AgentIndexEntry[]>("index");
  if (!index) throw new Error("The item list is missing. Build the registry first.");
  return index;
}

/** Best match first. Without a query, every item in its usual order. */
export function rankAgentItems(items: AgentIndexEntry[], query?: string): AgentIndexEntry[] {
  const words = queryWords(query ?? "");
  if (!words.length) return items;
  return items
    .map((item) => ({
      item,
      score: wordScore(
        [
          [`${item.id} ${item.title}`, 6],
          [item.whenToUse.join(" "), 3],
          [item.description, 3],
          [item.category ?? "", 2],
          [item.exports.join(" "), 1],
        ],
        words,
      ),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}

/** Agents write an id in many ways: `reka/rating`, `rating`, `@sulaf/reka/rating` or `Rating`. */
export async function getAgentItem(input: string): Promise<AgentItem> {
  const items = await listAgentItems();
  const name = input.trim().replace("@sulaf/", "").replace(".json", "");
  const lower = name.toLowerCase();
  const entry =
    items.find(({ id }) => id === lower) ??
    items.find(({ id }) => id.split("/").at(-1) === lower) ??
    items.find(({ title }) => title.toLowerCase() === lower) ??
    items.find(({ exports }) => exports.includes(name));
  const item = entry && (await read<AgentItem>(entry.id));
  if (item) return item;

  // Without the base, or `reka` would match every item.
  const words = name.split("/").at(-1)!.replaceAll("-", " ");
  const close = queryWords(words).length ? rankAgentItems(items, words).slice(0, 5) : [];
  throw new Error(
    close.length
      ? `There is no item "${input}". Close matches: ${close.map(({ id }) => id).join(", ")}`
      : `There is no item "${input}". Call search-items to see what exists.`,
  );
}
