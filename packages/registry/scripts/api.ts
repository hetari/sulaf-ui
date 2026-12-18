import { existsSync, readFileSync, readdirSync } from "node:fs";

import { resolve } from "pathe";
import ts from "typescript";
import { createChecker } from "vue-component-meta";

import type { ComponentApi, ItemApi, MemberApi } from "./agent-schema";
import { type LoadedItem, root } from "./load";

const collapse = (text: string) => text.split("\n").join(" ").split(" ").filter(Boolean).join(" ");

/** One line of plain Markdown. Reka ends some texts with a link that says nothing about the prop. */
const oneLine = (text: string) =>
  collapse(text.split("Read our [Composition]")[0]!.replaceAll("<br>", " "));

/** Every optional prop is `| undefined`, so it says nothing. */
const cleanType = (type: string) => {
  const end = " | undefined";
  return collapse(type.endsWith(end) ? type.slice(0, -end.length) : type);
};

/** `[payload: number]` -> `payload: number`. */
const cleanPayload = (type: string) =>
  collapse(type.startsWith("[") && type.endsWith("]") ? type.slice(1, -1) : type);

const inPackage = (file: string) => file.includes("/node_modules/");

/** Reads the public API of the items. Loading the types takes most of the time, so do it once. */
export function readApis(items: LoadedItem[]): Map<string, ItemApi> {
  const checker = createChecker(resolve(root, "tsconfig.json"), { schema: false });
  const program = checker.getProgram();
  if (!program) throw new Error("api: TypeScript could not load packages/registry/tsconfig.json");
  const types = program.getTypeChecker();

  /** An alias such as `Direction` tells the reader nothing, so write its values: `"ltr" | "rtl"`. */
  const typeOf = (text: string, type: ts.Type): string => {
    // A generic name such as `T` tells the reader nothing, so write what it may be.
    const parts = (type.isUnion() ? type.types : [type]).filter(
      (part) => !(part.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)),
    );
    const nullable = type.isUnion() && type.types.some((part) => part.flags & ts.TypeFlags.Null);
    const isGeneric = (part: ts.Type) =>
      (part.isIntersection() ? part.types : [part]).some(
        (inner) => inner.flags & ts.TypeFlags.TypeParameter,
      );
    // `Range & boolean` is a union of generic parts, so look at each one.
    const constraints = parts.every(isGeneric)
      ? parts.map((part) => types.getBaseConstraintOfType(part))
      : [];
    if (constraints.length && constraints.every((constraint) => constraint !== undefined)) {
      const names = new Set(
        constraints.map((constraint) => typeOf(types.typeToString(constraint!), constraint!)),
      );
      const resolved = names.has("true") && names.has("false") ? "boolean" : [...names].join(" | ");
      return nullable ? `${resolved} | null` : resolved;
    }

    const clean = cleanType(text).replaceAll("<Range>", "");
    if (clean.includes('"') || !type.isUnion()) return clean;
    const values = type.types.filter((part) => !(part.flags & ts.TypeFlags.Undefined));
    return values.length > 1 && values.every((part) => part.isLiteral())
      ? values.map((part) => types.typeToString(part)).join(" | ")
      : clean;
  };

  /** The comments in a `<Component>Emits` type. The extractor does not give them for events. */
  const eventDocs = (emits?: ts.Symbol) => {
    if (!emits) return () => ({ description: "", payload: undefined });
    const symbol = emits.flags & ts.SymbolFlags.Alias ? types.getAliasedSymbol(emits) : emits;
    const type = types.getDeclaredTypeOfSymbol(symbol);
    return (event: string) => {
      const property = type.getProperty(event);
      return {
        description: oneLine(
          ts.displayPartsToString(property?.getDocumentationComment(types) ?? []),
        ),
        payload: property && types.typeToString(types.getTypeOfSymbol(property)),
      };
    };
  };

  const component = (name: string, file: string, emits?: ts.Symbol): ComponentApi => {
    const eventDoc = eventDocs(emits);
    const meta = checker.getComponentMeta(file);
    const member = (entry: { name: string; type: string; description: string }): MemberApi => ({
      name: entry.name,
      type: cleanType(entry.type),
      description: oneLine(entry.description),
    });
    return {
      name,
      props: meta.props
        .filter((prop) => !prop.global)
        .map((prop) => {
          const tag = prop.tags.find(({ name: tagName }) => tagName.startsWith("default"))?.text;
          const fallback = prop.default ?? (tag && collapse(tag).replaceAll("`", ""));
          return {
            name: prop.name,
            type: typeOf(prop.type, prop.getTypeObject()),
            required: prop.required,
            ...(fallback && fallback !== "undefined" ? { default: collapse(fallback) } : {}),
            description: oneLine(prop.description),
            own: prop.getDeclarations().some((declaration) => !inPackage(declaration.file)),
          };
        })
        // What you must pass, then what Sulaf adds, then what the primitive has.
        .sort((a, b) => Number(b.required) - Number(a.required) || Number(b.own) - Number(a.own)),
      events: meta.events.map((event) => {
        const declared = eventDoc(event.name);
        // The extractor loses the payload of a `defineModel` event.
        const payload = event.type === "unknown[]" ? (declared.payload ?? event.type) : event.type;
        return {
          name: event.name,
          type: cleanPayload(payload),
          description: oneLine(event.description) || declared.description,
        };
      }),
      slots: meta.slots.map(member),
      exposed: meta.exposed.map(member),
      acceptsClass: readFileSync(file, "utf8").includes("props.class"),
    };
  };

  const read = ({ dir, files }: LoadedItem): ItemApi => {
    const api: ItemApi = {
      components: [],
      functions: [],
      types: [],
      utilities: files
        .filter(({ path }) => path.endsWith(".css"))
        .flatMap(({ path }) => readFileSync(resolve(root, path), "utf8").split("\n"))
        .filter((line) => line.startsWith("@utility "))
        .map((line) => line.slice("@utility ".length).split("{")[0]!.trim()),
      exports: { values: [], types: [] },
    };
    const index = program.getSourceFile(resolve(root, dir, "index.ts"));
    const module = index && types.getSymbolAtLocation(index);
    // A style item has only a stylesheet.
    if (!module) return api;

    const exports = types.getExportsOfModule(module);
    const emitsOf = (name: string) => exports.find((symbol) => symbol.name === `${name}Emits`);
    for (const exported of exports) {
      const { name } = exported;
      const symbol =
        exported.flags & ts.SymbolFlags.Alias ? types.getAliasedSymbol(exported) : exported;
      const declaration = symbol.declarations?.[0];
      const file = declaration?.getSourceFile().fileName ?? "";
      const description = oneLine(ts.displayPartsToString(symbol.getDocumentationComment(types)));

      if (!(symbol.flags & ts.SymbolFlags.Value) && !file.endsWith(".vue")) {
        api.exports.types.push(name);
        if (declaration && !inPackage(file)) {
          const text = declaration.getText();
          api.types.push({
            name,
            type: text.startsWith("export ") ? text.slice("export ".length) : text,
            description,
          });
        }
        continue;
      }
      api.exports.values.push(name);
      if (file.endsWith(".vue")) {
        api.components.push(component(name, file, emitsOf(name)));
        continue;
      }
      const type = types.getTypeOfSymbolAtLocation(symbol, declaration ?? index);
      const [signature] = type.getCallSignatures();
      if (signature) {
        api.functions.push({
          name,
          type: collapse(
            types.signatureToString(
              signature,
              undefined,
              ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.WriteArrowStyleSignature,
            ),
          ),
          description,
        });
      }
    }

    const tables = new Set(api.components.flatMap((c) => [`${c.name}Props`, `${c.name}Emits`]));
    api.types = api.types.filter((type) => !tables.has(type.name));
    return api;
  };

  return new Map(items.map((item) => [item.id, read(item)]));
}

/** Component name -> the shadcn-vue primitive folder that exports it, such as `Button` -> `button`. */
export function readPrimitives(): Map<string, string> {
  const ui = resolve(root, "../ui/src/components/ui");
  const found = new Map<string, string>();
  for (const folder of readdirSync(ui, { withFileTypes: true })) {
    const file = resolve(ui, folder.name, "index.ts");
    // A checkout can keep an empty folder of a primitive that was removed.
    if (!existsSync(file)) continue;
    const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest);
    for (const statement of source.statements) {
      if (!ts.isExportDeclaration(statement) || !statement.exportClause) continue;
      if (!ts.isNamedExports(statement.exportClause)) continue;
      for (const { name } of statement.exportClause.elements) found.set(name.text, folder.name);
    }
  }
  return found;
}
