import ts from "typescript";
import { parse as parseSFC } from "vue/compiler-sfc";

const AT_PREFIX = "@/";
const UI_PREFIX = "@sulaf/ui/";

type Edit = { start: number; end: number; text: string };

/** Spans of `@/…` module specifiers (import, export-from, dynamic import) inside plain script text. */
function atAliasEdits(script: string, offset: number, kind: ts.ScriptKind): Edit[] {
  const source = ts.createSourceFile("f", script, ts.ScriptTarget.Latest, true, kind);
  const edits: Edit[] = [];
  const visit = (node: ts.Node): void => {
    let literal: ts.Node | undefined;
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteralLike(node.moduleSpecifier)
    ) {
      literal = node.moduleSpecifier;
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteralLike(node.arguments[0])
    ) {
      literal = node.arguments[0];
    }
    if (literal && ts.isStringLiteralLike(literal) && literal.text.startsWith(AT_PREFIX)) {
      // Keep the original quote; only the text after the opening quote changes.
      const start = literal.getStart(source) + 1 + offset;
      edits.push({ start, end: start + AT_PREFIX.length, text: UI_PREFIX });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return edits;
}

/**
 * Rewrites upstream shadcn-vue `@/…` module specifiers to `@sulaf/ui/…`: the inverse of the
 * install-time alias rewrite. Syntax-aware, so strings, comments and template text stay untouched.
 */
export function normalizeUiImports(code: string, file: string): string {
  const edits: Edit[] = [];
  if (file.endsWith(".vue")) {
    const { descriptor } = parseSFC(code);
    for (const block of [descriptor.script, descriptor.scriptSetup]) {
      if (!block) continue;
      const kind = block.lang === "tsx" ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
      edits.push(...atAliasEdits(block.content, block.loc.start.offset, kind));
    }
  } else {
    const kind = file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    edits.push(...atAliasEdits(code, 0, kind));
  }
  return edits
    .sort((a, b) => b.start - a.start)
    .reduce((out, e) => out.slice(0, e.start) + e.text + out.slice(e.end), code);
}
