import { rawConfigSchema } from "shadcn-vue/schema";

import { moduleSpecifierFromInstallerOutput } from "./regexp/imports";
import {
  REGISTRY_COMPONENTS_SEGMENT,
  REGISTRY_COMPOSABLES_SEGMENT,
  REGISTRY_LIB_SEGMENT,
  REGISTRY_ROOT_SEGMENT,
  REGISTRY_UI_SEGMENT,
} from "./regexp/paths";

export type InstallerAliases = Required<
  Pick<
    typeof rawConfigSchema._output.aliases,
    "components" | "utils" | "ui" | "lib" | "composables"
  > & { hooks: string }
>;

export type InstallerAliasInput = {
  components: string;
  utils: string;
  ui?: string;
  lib?: string;
  hooks?: string;
  composables?: string;
};

const aliasPathRoot = (alias: string): string => alias.split("/")[0]!;

const replacePrefix = (value: string, prefix: string, replacement: string): string =>
  value.startsWith(prefix) ? `${replacement}${value.slice(prefix.length)}` : value;

const replaceSuffix = (value: string, suffix: string, replacement: string): string =>
  value.endsWith(suffix) ? `${value.slice(0, -suffix.length)}${replacement}` : value;

/**
 * Fills optional alias keys the way `shadcn-vue` init writes `components.json`
 * (a components path ending in `/components` becomes `/lib` or `/composables`)
 * and the way `updateImportAliases` defaults `ui`.
 */
export function resolveInstallerAliases(aliases: InstallerAliasInput): InstallerAliases {
  const composables =
    aliases.composables ??
    aliases.hooks ??
    replaceSuffix(aliases.components, "/components", "/composables");
  return {
    components: aliases.components,
    utils: aliases.utils,
    ui: aliases.ui ?? `${aliases.components}/ui`,
    lib: aliases.lib ?? replaceSuffix(aliases.components, "/components", "/lib"),
    hooks: composables,
    composables,
  };
}

/**
 * shadcn-vue@2.8.2 `updateImportAliases` (packages/cli/src/utils/transformers/transform-import.ts).
 * Not exported from `shadcn-vue` yet; kept in sync via shadcn-installer-parity.spec.ts.
 */
export function updateImportAliases(
  moduleSpecifier: string,
  config: { aliases: InstallerAliasInput | InstallerAliases },
  isRemote = false,
): string {
  const { aliases } = { aliases: resolveInstallerAliases(config.aliases) };

  if (!moduleSpecifier.startsWith("@/") && !isRemote) return moduleSpecifier;

  if (isRemote && moduleSpecifier.startsWith("@/")) {
    moduleSpecifier = replacePrefix(moduleSpecifier, "@/", "@/registry/new-york/");
  }

  if (moduleSpecifier.startsWith("@/styles/")) {
    moduleSpecifier = replacePrefix(moduleSpecifier, "@/styles/", "@/registry/");
  }

  if (!moduleSpecifier.startsWith("@/registry/")) {
    const root = aliases.components.split("/")[0]!;
    return replacePrefix(moduleSpecifier, "@/", `${root}/`);
  }

  if (REGISTRY_UI_SEGMENT.test(moduleSpecifier)) {
    return moduleSpecifier.replace(REGISTRY_UI_SEGMENT, aliases.ui ?? `${aliases.components}/ui`);
  }

  if (aliases.components && REGISTRY_COMPONENTS_SEGMENT.test(moduleSpecifier)) {
    return moduleSpecifier.replace(REGISTRY_COMPONENTS_SEGMENT, aliases.components);
  }

  if (aliases.lib && REGISTRY_LIB_SEGMENT.test(moduleSpecifier)) {
    return moduleSpecifier.replace(REGISTRY_LIB_SEGMENT, aliases.lib);
  }

  if (aliases.composables && REGISTRY_COMPOSABLES_SEGMENT.test(moduleSpecifier)) {
    return moduleSpecifier.replace(REGISTRY_COMPOSABLES_SEGMENT, aliases.composables);
  }

  return moduleSpecifier.replace(REGISTRY_ROOT_SEGMENT, aliases.components);
}

const importStub = (moduleSpecifier: string, named?: "cn"): string => {
  const clause = named ? `{ ${named} }` : "x";
  if (!moduleSpecifier.includes("'")) {
    return `import ${clause} from '${moduleSpecifier}';\n`;
  }
  if (!moduleSpecifier.includes('"')) {
    return `import ${clause} from "${moduleSpecifier}";\n`;
  }
  throw new Error(`module specifier cannot be quoted for installer simulation: ${moduleSpecifier}`);
};

const specifierFromInstaller = async (
  raw: string,
  aliases: InstallerAliasInput | InstallerAliases,
): Promise<string> => {
  const { configWithDefaults, createConfig, transformInstallerSource } =
    await import("./shadcn-cli-runtime");
  const config = configWithDefaults(
    createConfig({
      style: "new-york",
      typescript: true,
      tailwind: {
        config: "",
        css: "assets/css/tailwind.css",
        baseColor: "zinc",
        cssVariables: true,
      },
      aliases: resolveInstallerAliases(aliases),
    }),
  );
  const code = await transformInstallerSource({
    filename: "sulaf-installer-stub.ts",
    raw,
    config,
    isRemote: false,
  });
  return moduleSpecifierFromInstallerOutput(code);
};

/** shadcn-vue `transformImport` utils branch; uses the published installer transform. */
export async function applyUtilsImportRetarget(
  sourcePath: string,
  config: { aliases: InstallerAliasInput | InstallerAliases },
  opts: { hasLocalCn?: boolean } = { hasLocalCn: true },
): Promise<string> {
  const raw = opts.hasLocalCn ? importStub(sourcePath, "cn") : importStub(sourcePath);
  const next = await specifierFromInstaller(raw, config.aliases);
  return next || sourcePath;
}

/**
 * Non-registry `@/…` paths (e.g. staged cn) use the components alias root. Retargeting
 * only runs when that root matches the utils alias root (shadcn-vue@2.8.2).
 */
export const installerAliasRootsCompatible = (
  aliases: InstallerAliasInput | InstallerAliases,
): boolean =>
  aliasPathRoot(resolveInstallerAliases(aliases).components) ===
  aliasPathRoot(resolveInstallerAliases(aliases).utils);
