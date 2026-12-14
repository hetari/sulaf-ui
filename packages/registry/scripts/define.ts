import { z } from "zod";

import { KEBAB_NAME } from "./regexp/items";

/** Folder under src/<base>/ -> default registry type */
export const KIND_TYPE = {
  ui: "registry:ui",
  blocks: "registry:block",
  components: "registry:component",
  hooks: "registry:hook",
  lib: "registry:lib",
  themes: "registry:theme",
  styles: "registry:style",
} as const;

export type Kind = keyof typeof KIND_TYPE;

// No `registry:font` or `registry:base`: see ADR-0003, S4.
const typeSchema = z.enum([
  "registry:ui",
  "registry:block",
  "registry:component",
  "registry:lib",
  "registry:hook",
  "registry:page",
  "registry:file",
  "registry:style",
  "registry:theme",
]);

const fileSchema = z.object({
  /** Relative to the item folder. */
  path: z.string(),
  /** Defaults to the item type. */
  type: typeSchema.optional(),
  /** Required by the CLI for registry:page and registry:file. */
  target: z.string().optional(),
});

export const itemSchema = z
  .object({
    name: z.string().regex(KEBAB_NAME, "kebab-case only"),
    type: typeSchema.optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    author: z.string().optional(),
    extends: z.string().optional(),
    /** Extras only. Imports are read from the files. */
    dependencies: z.array(z.string()).default([]),
    devDependencies: z.array(z.string()).default([]),
    /** Extras only: `@sulaf/<id>` (such as `@sulaf/reka/foo` or `@sulaf/use-bar`), an upstream name, or a URL. */
    registryDependencies: z.array(z.string()).default([]),
    files: z.array(fileSchema).optional(),
    cssVars: z.record(z.string(), z.any()).optional(),
    css: z.record(z.string(), z.any()).optional(),
    docs: z.string().optional(),
    categories: z.array(z.string()).optional(),
    meta: z.record(z.string(), z.any()).optional(),
  })
  // A misspelled key would otherwise be dropped without a word.
  .strict();

export type ItemInput = z.input<typeof itemSchema>;
export type Item = z.output<typeof itemSchema>;
export const defineItem = (input: ItemInput): Item => itemSchema.parse(input);
