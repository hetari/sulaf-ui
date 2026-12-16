import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

import { flattenRegistryTypes } from "./flatten-registry-types";
import { generatePreviewGlobsModule } from "./generate-preview-globs";
import type { ResolvedSourcesConfig } from "./types";

export async function writeGeneratedModules(
  config: ResolvedSourcesConfig,
  rootDir: string,
): Promise<string> {
  const target = join(rootDir, "app/generated/preview-globs.ts");
  await mkdir(dirname(target), { recursive: true });
  let flat: Record<string, string> = {};
  try {
    flat = flattenRegistryTypes(rootDir, config.componentRoots);
  } catch (error) {
    console.warn("[sources] could not read registry prop types", error);
  }
  await writeFile(
    join(rootDir, "app/generated/flat-types.json"),
    `${JSON.stringify(flat, null, 2)}\n`,
    "utf8",
  );
  const source = generatePreviewGlobsModule(config);
  await writeFile(target, source, "utf8");
  await writeFile(
    join(rootDir, "app/generated/sources-config.json"),
    `${JSON.stringify(config, null, 2)}\n`,
    "utf8",
  );
  return target;
}
