import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

import ts from "typescript";

import { WORD_KEY_RE } from "../../../shared/regexp/preview/controls";
import { appPathToPreviewGlobKey } from "./glob-keys";

function loadCompilerOptions(configPath: string): ts.CompilerOptions {
  const file = ts.readConfigFile(configPath, ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(file.config, ts.sys, resolve(configPath, ".."));
  return { ...parsed.options, noEmit: true, skipLibCheck: true };
}

// The `@preview` hint line for a prop, when its source has the tag.
function previewComment(prop: ts.Symbol): string {
  const tag = prop.getJsDocTags().find((item) => item.name === "preview");
  const text = tag?.text ? ts.displayPartsToString(tag.text) : "";
  return text ? `  /** @preview ${text} */\n` : "";
}

const TYPE_FORMAT =
  ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;

// Unions are spelled out so the panel sees the options, not an alias name.
function typeText(checker: ts.TypeChecker, type: ts.Type, at: ts.Node): string {
  if (!type.isUnion()) return checker.typeToString(type, at, TYPE_FORMAT);
  const parts = type.types.map((member) => checker.typeToString(member, at, TYPE_FORMAT));
  const hasBoolean = parts.includes("true") && parts.includes("false");
  const rest = hasBoolean ? parts.filter((part) => part !== "true" && part !== "false") : parts;
  return [...(hasBoolean ? ["boolean"] : []), ...rest].join(" | ");
}

function propLine(checker: ts.TypeChecker, prop: ts.Symbol, at: ts.Node): string {
  const optional = (prop.flags & ts.SymbolFlags.Optional) !== 0 ? "?" : "";
  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, at));
  const name = WORD_KEY_RE.test(prop.name) ? prop.name : JSON.stringify(prop.name);
  return `${previewComment(prop)}  ${name}${optional}: ${typeText(checker, type, at)};\n`;
}

function flattenFile(checker: ts.TypeChecker, source: ts.SourceFile): string | null {
  const imports = source.statements.filter(ts.isImportDeclaration).map((node) => ({
    text: node.getText(source),
    from: ts.isStringLiteral(node.moduleSpecifier) ? node.moduleSpecifier.text : "",
  }));
  const rekaImports = imports.filter(({ from }) => from === "reka-ui").map(({ text }) => text);
  if (rekaImports.length === 0 && !imports.some(({ from }) => from.startsWith("../"))) return null;

  const blocks = source.statements
    .filter(
      (node): node is ts.TypeAliasDeclaration | ts.InterfaceDeclaration =>
        ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node),
    )
    .filter((node) => node.name.text.endsWith("Props"))
    .map((node) => {
      const type = checker.getTypeAtLocation(node.name);
      const lines = checker
        .getPropertiesOfType(type)
        .map((prop) => propLine(checker, prop, node))
        .join("");
      return `export interface ${node.name.text} {\n${lines}}\n`;
    });

  return [...rekaImports, ...blocks].join("\n");
}

/**
 * Plain prop lists for the registry `types.ts` files that build on Reka UI types, or on
 * the types of a sibling item. The Customize panel reads source text and cannot follow
 * `reka-ui` or `../<item>`, so it reads these lists instead. Keys match the
 * `import.meta.glob` keys of the raw files.
 */
export function flattenRegistryTypes(
  rootDir: string,
  componentRoots: readonly string[],
): Record<string, string> {
  const files = new Map<string, string>();
  for (const root of componentRoots) {
    const dir = resolve(rootDir, root);
    if (!existsSync(dir)) continue;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const file = join(dir, entry.name, "types.ts");
      if (entry.isDirectory() && existsSync(file))
        files.set(file, `${appPathToPreviewGlobKey(root)}/${entry.name}/types.ts`);
    }
  }
  if (files.size === 0) return {};

  const configPath = ts.findConfigFile(
    resolve(rootDir, componentRoots[0] ?? "."),
    ts.sys.fileExists,
  );
  if (!configPath) return {};

  const program = ts.createProgram([...files.keys()], loadCompilerOptions(configPath));
  const checker = program.getTypeChecker();
  const flat: Record<string, string> = {};
  for (const [file, key] of files) {
    const source = program.getSourceFile(file);
    const text = source ? flattenFile(checker, source) : null;
    if (text) flat[key] = text;
  }
  return flat;
}
