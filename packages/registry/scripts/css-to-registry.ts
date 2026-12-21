import type { AtRule, Container, Declaration, Rule } from "postcss";
import { parse } from "postcss";

/** shadcn registry-item `css` — see https://ui.shadcn.com/schema/registry-item.json */
export type RegistryCss = Record<string, unknown>;

function declarationsFromRule(rule: Rule): Record<string, string> {
  const out: Record<string, string> = {};
  for (const node of rule.nodes ?? []) {
    if (node.type === "decl") {
      const decl = node as Declaration;
      out[decl.prop] = decl.important ? `${decl.value} !important` : decl.value;
    }
  }
  return out;
}

function containerToRegistryCss(container: Container): RegistryCss {
  const css: RegistryCss = {};

  for (const node of container.nodes ?? []) {
    // `@utility x { tab-size: 4 }` holds declarations with no selector around them.
    if (node.type === "decl") {
      css[node.prop] = node.important ? `${node.value} !important` : node.value;
      continue;
    }

    if (node.type === "atrule") {
      const atRule = node as AtRule;
      const key = `@${atRule.name}${atRule.params ? ` ${atRule.params}` : ""}`;

      if (atRule.name === "keyframes") {
        const steps: RegistryCss = {};
        for (const child of atRule.nodes ?? []) {
          if (child.type === "rule") {
            steps[(child as Rule).selector] = declarationsFromRule(child as Rule);
          }
        }
        css[key] = steps;
        continue;
      }

      if (atRule.name === "property") {
        const decls: Record<string, string> = {};
        for (const child of atRule.nodes ?? []) {
          if (child.type === "decl") {
            const decl = child as Declaration;
            decls[decl.prop] = decl.value;
          }
        }
        css[key] = decls;
        continue;
      }

      if (atRule.name === "import") continue;

      css[key] = containerToRegistryCss(atRule);
      continue;
    }

    if (node.type === "rule") {
      const rule = node as Rule;
      // Keeps `@apply` and nested rules, not only declarations.
      const decls = containerToRegistryCss(rule);
      if (Object.keys(decls).length > 0) {
        css[rule.selector] = decls;
      }
    }
  }

  return css;
}

export function cssSourceToRegistryCss(source: string): RegistryCss {
  return containerToRegistryCss(parse(source));
}

function isPlainObject(value: unknown): value is RegistryCss {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Deep merge: nested at-rules and selectors from later sources extend, not replace, earlier ones. */
function mergeInto(target: RegistryCss, source: RegistryCss): void {
  for (const [key, value] of Object.entries(source)) {
    const current = target[key];
    if (isPlainObject(current) && isPlainObject(value)) {
      mergeInto(current, value);
    } else {
      target[key] = value;
    }
  }
}

export function mergeRegistryCssFromFiles(
  existing: RegistryCss | undefined,
  sources: string[],
): RegistryCss | undefined {
  if (sources.length === 0) return existing;

  const merged: RegistryCss = structuredClone(existing ?? {});
  for (const source of sources) {
    mergeInto(merged, cssSourceToRegistryCss(source));
  }
  return Object.keys(merged).length > 0 ? merged : undefined;
}
