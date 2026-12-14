/**
 * Public interface of @sulaf/transforms: the import rewrite and its result.
 * The installer adapter (`shadcn-import-aliases`, `shadcn-cli-runtime`) is an internal seam
 * used by the parity spec, not part of this interface.
 */
export { SHARED_BASE, rewriteImports } from "./imports";
export type { ItemKind, RewriteResult, Sibling } from "./imports";
export { normalizeUiImports } from "./normalize";
