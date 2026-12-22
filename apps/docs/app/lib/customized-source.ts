import { babelParse, parse } from "@vue/compiler-sfc";
import {
  BLANK_LINES_RE,
  CAMEL_HUMP_RE,
  IDENTIFIER_RE,
  PROPS_WORD_RE,
  wordPattern,
} from "~~/shared/regexp/preview/customize";

import type { BoundProp } from "~/lib/preview-controls-model";

export type Customization = {
  /** Every prop the preview binds. */
  props: Record<string, BoundProp>;
  /** The ones the reader changed. */
  changed: Record<string, BoundProp>;
};

type Edit = { start: number; end: number; text: string };

const LINE_WIDTH = 100;

function applyEdits(source: string, edits: Edit[]): string {
  return edits
    .toSorted((a, b) => b.start - a.start)
    .reduce((out, { start, end, text }) => out.slice(0, start) + text + out.slice(end), source);
}

function literal(value: BoundProp, indent = ""): string {
  if (typeof value !== "object") return JSON.stringify(value);
  const inner = `${indent}  `;
  const list = Array.isArray(value);
  const items = list
    ? value.map((item) => literal(item, inner))
    : Object.entries(value).map(
        ([key, item]) =>
          `${IDENTIFIER_RE.test(key) ? key : JSON.stringify(key)}: ${literal(item, inner)}`,
      );
  const [open, close] = list ? ["[", "]"] : ["{", "}"];
  const pad = list ? "" : " ";
  const line = `${open}${pad}${items.join(", ")}${pad}${close}`;
  if (line.length < 70 && !line.includes("\n")) return line;
  return `${open}\n${items.map((item) => `${inner}${item},`).join("\n")}\n${indent}${close}`;
}

/** A `withDefaults` entry: objects and arrays need a factory. */
function defaultValue(value: BoundProp): string {
  if (typeof value !== "object") return literal(value, "  ");
  const text = literal(value, "  ");
  return Array.isArray(value) ? `() => ${text}` : `() => (${text})`;
}

function attribute(name: string, value: BoundProp): string {
  const attr = name.replace(CAMEL_HUMP_RE, (capital) => `-${capital.toLowerCase()}`);
  if (value === true) return attr;
  if (typeof value === "string")
    return `${attr}="${value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"`;
  return `:${attr}="${typeof value === "object" ? name : value}"`;
}

function parseScript(content: string) {
  return babelParse(content, { sourceType: "module", plugins: ["typescript"] }).program.body;
}

/** Drop type imports and local types that nothing uses once `defineProps` is gone. */
function removeUnusedTypes(script: string): string {
  const unused = (name: string) => script.match(wordPattern(name))?.length === 1;
  const edits: Edit[] = [];
  for (const node of parseScript(script)) {
    const names =
      node.type === "ImportDeclaration" && node.importKind === "type"
        ? node.specifiers.map((specifier) => specifier.local.name)
        : node.type === "TSInterfaceDeclaration" || node.type === "TSTypeAliasDeclaration"
          ? [node.id.name]
          : [];
    if (names.length > 0 && names.every(unused)) {
      const start = node.leadingComments?.[0]?.start ?? node.start!;
      edits.push({ start, end: node.end!, text: "" });
    }
  }
  if (edits.length === 0) return script;
  return removeUnusedTypes(applyEdits(script, edits));
}

/**
 * A demo's source with the values of the customize panel. A demo that only forwards
 * `v-bind="props"` to one tag gets them as attributes. Any other demo keeps its shape, and the
 * changed values go into `withDefaults`.
 */
export function customizedSource(source: string, { props, changed }: Customization): string {
  const { descriptor } = parse(source);
  const setup = descriptor.scriptSetup;
  const template = descriptor.template;
  if (!setup || !template?.ast) return source;

  let declaration: { start: number; end: number } | undefined;
  let defaults: any;
  let typeCall: { start: number; end: number } | undefined;
  for (const node of parseScript(setup.content)) {
    const call: any =
      node.type === "VariableDeclaration"
        ? node.declarations[0]?.init
        : node.type === "ExpressionStatement"
          ? node.expression
          : undefined;
    const callee = call?.callee?.name;
    if (callee !== "withDefaults" && callee !== "defineProps") continue;
    declaration = { start: node.start!, end: node.end! };
    if (callee === "withDefaults") defaults = call.arguments[1];
    else typeCall = { start: call.start, end: call.end };
  }
  if (!declaration) return source;

  const entries: any[] = defaults?.properties ?? [];
  const tags: any[] = [];
  const visit = (node: any) => {
    if (node.props?.some((p: any) => p.name === "bind" && !p.arg && p.exp?.content === "props"))
      tags.push(node);
    node.children?.forEach(visit);
  };
  visit(template.ast);

  const isKey = (p: any) => p.name === "bind" && p.arg?.content === "key";
  const tag = tags.length === 1 ? tags[0] : undefined;
  const otherUses =
    setup.content.slice(0, declaration.start) +
    setup.content.slice(declaration.end) +
    (tag
      ? applyEdits(
          template.content,
          tag.props
            .filter((p: any) => isKey(p) || (p.name === "bind" && !p.arg))
            .map((p: any) => ({
              start: p.loc.start.offset - template.loc.start.offset,
              end: p.loc.end.offset - template.loc.start.offset,
              text: "",
            })),
        )
      : "");
  const inline =
    tag && !PROPS_WORD_RE.test(otherUses) && entries.every((entry) => entry.key?.name in props);

  if (!inline) {
    const offset = setup.loc.start.offset;
    const edits: Edit[] = [];
    const added: string[] = [];
    for (const [name, value] of Object.entries(changed)) {
      const entry = entries.find((item) => item.key?.name === name);
      const text = `${name}: ${defaultValue(value)}`;
      if (entry) edits.push({ start: offset + entry.start, end: offset + entry.end, text });
      else added.push(`  ${text},`);
    }
    if (added.length > 0 && defaults) {
      const last = entries.at(-1);
      const at = offset + (last ? last.end : defaults.start + 1);
      const comma = last && setup.content[last.end] !== "," ? "," : "";
      const trailing = setup.content[last?.end] === "," ? 1 : 0;
      edits.push({
        start: at + trailing,
        end: at + trailing,
        text: `${comma}\n${added.join("\n")}`,
      });
    } else if (added.length > 0 && typeCall) {
      const call = setup.content.slice(typeCall.start, typeCall.end);
      edits.push({
        start: offset + typeCall.start,
        end: offset + typeCall.end,
        text: `withDefaults(${call}, {\n${added.join("\n")}\n})`,
      });
    }
    return applyEdits(source, edits);
  }

  const attrs: string[] = tag.props.flatMap((p: any) => {
    if (isKey(p)) return [];
    if (p.name !== "bind" || p.arg) return [p.loc.source];
    return Object.entries(props).map(([name, value]) => attribute(name, value));
  });
  const start = tag.loc.start.offset;
  const last = tag.props.at(-1);
  const close = source.indexOf(">", last.loc.end.offset);
  const selfClosing = source[close - 1] === "/";
  const indent = source.slice(source.lastIndexOf("\n", start) + 1, start);
  const oneLine = `<${[tag.tag, ...attrs].join(" ")}${selfClosing ? " />" : ">"}`;
  const open =
    indent.length + oneLine.length <= LINE_WIDTH
      ? oneLine
      : `<${tag.tag}\n${attrs.map((a) => `${indent}  ${a}`).join("\n")}\n${indent}${selfClosing ? "/>" : ">"}`;

  const consts = Object.entries(props)
    .filter(([, value]) => typeof value === "object")
    .map(([name, value]) => `const ${name} = ${literal(value)};`)
    .join("\n");
  const script = removeUnusedTypes(
    setup.content.slice(0, declaration.start) + consts + setup.content.slice(declaration.end),
  )
    .replace(BLANK_LINES_RE, "\n\n")
    .trim();

  const blockStart = source.lastIndexOf("<script", setup.loc.start.offset);
  const blockEnd = source.indexOf("</script>", setup.loc.end.offset) + "</script>".length;
  return applyEdits(source, [
    { start, end: close + 1, text: open },
    script
      ? { start: setup.loc.start.offset, end: setup.loc.end.offset, text: `\n${script}\n` }
      : { start: blockStart, end: blockEnd, text: "" },
  ]).trimStart();
}
