import type { ItemApi, ItemReference } from "../../../../packages/registry/scripts/agent-schema";
import { REFERENCE_RE, TABLE_RULE_RE } from "../regexp/surface";

/**
 * Replaces `::api-reference` and `::package-exports` with Markdown generated from the source. The
 * page, Copy Page, llms.txt, search and the MCP server then all read the same text.
 */
export function expandReferences(body: string, references: Record<string, ItemReference>): string {
  return body.replace(REFERENCE_RE, (block: string, name: string, item: string) => {
    const reference = references[item];
    return (name === "api-reference" ? reference?.api : reference?.exports) ?? block;
  });
}

/** First header cells of the tables that `::api-reference` writes from the source. */
const GENERATED_TABLES = new Set(["Prop", "Event", "Emit", "Slot", "Model", "Exposed"]);

/**
 * API that a page writes by hand: an item with no `::api-reference`, or a table that the block
 * would write. Such a table does not change with the source.
 */
export function referenceProblems(
  source: string,
  items: string[],
  apis: Record<string, ItemApi>,
): string[] {
  const generated = new Set<string>(
    Array.from(source.matchAll(REFERENCE_RE))
      .filter((match) => match[1] === "api-reference")
      .map((match) => match[2]!),
  );
  const problems = items
    .filter((item) => {
      const api = apis[item];
      return api && api.components.length + api.functions.length > 0 && !generated.has(item);
    })
    .map((item) => `add ::api-reference{item="${item}"} under "## API Reference"`);

  let inCode = false;
  const lines = source.split("\n");
  for (const [index, line] of lines.entries()) {
    if (line.startsWith("```")) inCode = !inCode;
    // A header is the row above the `| --- |` row.
    if (inCode || !line.startsWith("|") || !TABLE_RULE_RE.test(lines[index + 1] ?? "")) continue;
    const head = line.split("|")[1]!.trim();
    if (GENERATED_TABLES.has(head)) {
      problems.push(
        `line ${index + 1}: delete the "${head}" table; ::api-reference writes it from the source. Put descriptions in comments on the declaration`,
      );
    }
  }
  return problems;
}
