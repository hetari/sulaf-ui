import type { ItemApi, ItemReference } from "../../../../packages/registry/scripts/agent-schema";
import { NAME_RE, REFERENCE_RE } from "../regexp/surface";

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

/**
 * Where a page disagrees with the source of its items: a table row for a prop that does not exist,
 * or a part or a Sulaf prop that the page never names.
 */
export function referenceProblems(
  source: string,
  items: string[],
  apis: Record<string, ItemApi>,
): string[] {
  const problems: string[] = [];
  const components = items.flatMap((item) => apis[item]?.components ?? []);
  const generated = new Set<string>(
    Array.from(source.matchAll(REFERENCE_RE))
      .filter((match) => match[1] === "api-reference")
      .map((match) => match[2]!),
  );

  // Every second piece is code: inline, or in a fence.
  const named = new Set(
    source
      .split("`")
      .filter((_, index) => index % 2 === 1)
      .flatMap((text) => text.match(NAME_RE) ?? []),
  );
  const written = new Set(source.match(NAME_RE));
  for (const item of items) {
    if (generated.has(item)) continue;
    for (const component of apis[item]?.components ?? []) {
      if (!written.has(component.name)) {
        problems.push(`${component.name} is exported by "${item}" but not documented`);
        continue;
      }
      for (const prop of component.props) {
        if (prop.own && !named.has(prop.name)) {
          problems.push(`prop "${prop.name}" of ${component.name} is not documented`);
        }
      }
    }
  }

  // Prop tables sit under a heading that names one or more parts.
  let parts: typeof components = [];
  let inProps = false;
  for (const line of source.split("\n")) {
    if (line.startsWith("#")) {
      const names = new Set(line.match(NAME_RE));
      parts = components.filter((component) => names.has(component.name));
    }
    if (!line.startsWith("|")) {
      inProps = false;
      continue;
    }
    const first = line.split("|")[1]!.trim();
    if (first === "Prop") inProps = true;
    if (!inProps || !parts.length) continue;
    // One row can name two props, such as `min`, `max`.
    const props = first.split("`").filter((_, index) => index % 2 === 1);
    for (const prop of props) {
      const exists =
        prop === "class" || parts.some((part) => part.props.some(({ name }) => name === prop));
      if (!exists) {
        problems.push(`${parts.map(({ name }) => name).join(", ")} has no prop "${prop}"`);
      }
    }
  }
  return problems;
}
