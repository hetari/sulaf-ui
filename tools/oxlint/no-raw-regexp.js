const MESSAGE =
  "Use magic-regexp createRegExp from the regexp module that owns the pattern, including in tests. A test must import that export instead of writing its own regex literal, RegExp constructor, or a second pattern. Fixed prefixes and suffixes should use startsWith, endsWith, includes, or slice.";

/**
 * @param {string | undefined} filename
 */
function isRegexpModule(filename) {
  if (typeof filename !== "string") return false;

  const normalized = filename.replaceAll("\\", "/");
  return (
    normalized.includes("/regexp/") ||
    normalized.endsWith("/regexp.ts") ||
    normalized.endsWith("/regexp.js")
  );
}

/**
 * @param {import("estree").Node | null | undefined} callee
 */
function isRegExpIdentifier(callee) {
  return callee != null && callee.type === "Identifier" && callee.name === "RegExp";
}

/**
 * @param {import("estree").Node | null | undefined} callee
 */
function isCreateRegExpCall(callee) {
  if (callee == null) return false;
  if (callee.type === "Identifier") return callee.name === "createRegExp";
  return (
    callee.type === "MemberExpression" &&
    !callee.computed &&
    callee.property.type === "Identifier" &&
    callee.property.name === "createRegExp"
  );
}

/** @type {import("eslint").Rule.RuleModule} */
const rule = {
  create(context) {
    return {
      Literal(node) {
        if (node.regex != null) {
          context.report({ node, message: MESSAGE });
        }
      },
      NewExpression(node) {
        if (isRegExpIdentifier(node.callee)) {
          context.report({ node, message: MESSAGE });
        }
      },
      CallExpression(node) {
        if (isRegExpIdentifier(node.callee)) {
          context.report({ node, message: MESSAGE });
          return;
        }

        if (isCreateRegExpCall(node.callee) && !isRegexpModule(context.filename)) {
          context.report({ node, message: MESSAGE });
        }
      },
    };
  },
};

const plugin = {
  meta: {
    name: "sulaf",
  },
  rules: {
    "no-raw-regexp": rule,
  },
};

export default plugin;
