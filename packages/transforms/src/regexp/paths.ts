import { anyOf, char, charIn, charNotIn, createRegExp, exactly, oneOrMore } from "magic-regexp";

const ITEM_KIND = anyOf("ui", "blocks", "components", "hooks", "lib");
const INSTALLER_KIND = anyOf("ui", "components", "composables", "lib");

/** A slash before a subpath, or the end of the path. */
const slashOrEnd = anyOf("/", exactly("").at.lineEnd());

/** A base folder name, such as `reka`, `ark` or `shared`. */
const BASE = oneOrMore(charNotIn("/"));

/** repo-relative path of a file inside an item folder: `src/<base>/<kind>/<name>/...` */
export const ITEM_PATH = createRegExp(
  exactly(
    "src/",
    BASE.grouped(),
    "/",
    ITEM_KIND.grouped(),
    "/",
    oneOrMore(charNotIn("/")).grouped(),
    slashOrEnd,
  ).at.lineStart(),
);

/** Nested kind directory segments (e.g. `/ui/`) are not installer-safe unless on-disk paths match. */
export const INSTALLER_NESTED_KIND_DIR = createRegExp(
  exactly("/", INSTALLER_KIND.grouped()).before("/"),
);

/** Item or file segments starting with a kind token trip shadcn-vue's greedy `/ui` match. */
export const INSTALLER_KIND_TOKEN = createRegExp(
  INSTALLER_KIND.grouped()
    .before(anyOf(charIn("-./"), exactly("").at.lineEnd()))
    .at.lineStart(),
);

/**
 * `@/registry/<middle>/ui` from the start of a specifier.
 * Group 1 is the greedy middle (shadcn-vue@2.8.2 `(.+)`), not used in the replacement.
 */
const registryKindSegment = (kind: string) =>
  createRegExp(exactly("@/registry/", oneOrMore(char).grouped(), "/", kind).at.lineStart());

export const REGISTRY_UI_SEGMENT = registryKindSegment("ui");
export const REGISTRY_COMPONENTS_SEGMENT = registryKindSegment("components");
export const REGISTRY_LIB_SEGMENT = registryKindSegment("lib");
export const REGISTRY_COMPOSABLES_SEGMENT = registryKindSegment("composables");

/** `@/registry/<first segment>` with no capture. The remainder of the specifier is kept. */
export const REGISTRY_ROOT_SEGMENT = createRegExp(
  exactly("@/registry/", oneOrMore(charNotIn("/"))).at.lineStart(),
);
