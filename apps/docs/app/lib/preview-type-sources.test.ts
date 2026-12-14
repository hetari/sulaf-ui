import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";
import { resolveRelativeImportPath } from "~~/shared/utils/resolve-relative";

import { appPathToPreviewGlobKey } from "~/lib/sources/glob-keys";

import { inferControlsFromSource } from "./preview-controls";
import { bundlePreviewTypeSources } from "./preview-type-sources";

describe("bundlePreviewTypeSources", () => {
  it("pulls interface bodies through export type from barrels", async () => {
    const files: Record<string, string> = {
      "beam/index.ts": `export type { BeamProps } from "./types";`,
      "beam/types.ts": `export interface BeamProps {
  speed?: number;
  delay?: number;
}`,
    };
    const load = async (path: string) => files[path];

    const bundled = await bundlePreviewTypeSources("beam", load);
    expect(bundled).toContain("interface BeamProps");
    expect(bundled).toContain("delay?: number");

    const demo = `<script setup lang="ts">
import type { BeamProps } from "./beam";
const props = withDefaults(
  defineProps<Pick<BeamProps, "speed">>(),
  { speed: 2 },
);
</script>`;

    const controls = inferControlsFromSource(demo, "", bundled);
    expect(controls.speed?.value).toBe(2);
    expect(controls.delay).toBeUndefined();
  });

  it("bundles border-beam registry props for customize filtering", async () => {
    const root = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../../../packages/registry/src/reka/components/border-beam",
    );
    const files: Record<string, string> = {
      [`${root}/index.ts`]: readFileSync(resolve(root, "index.ts"), "utf8"),
      [`${root}/types.ts`]: readFileSync(resolve(root, "types.ts"), "utf8"),
    };
    const load = async (path: string) => files[path];

    const bundled = await bundlePreviewTypeSources(root, load);
    const demoRoot = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../../../packages/registry/src/reka",
    );
    const demo = readFileSync(resolve(demoRoot, "examples/border-beam/basic.vue"), "utf8");
    const component = readFileSync(resolve(root, "BorderBeam.vue"), "utf8");

    const demoControls = inferControlsFromSource(demo, "", bundled);
    expect(demoControls.delay?.value).toBe(0);
    expect(demoControls.lengthEnd?.supplied).toBe(false);

    const filtered = inferControlsFromSource(
      component,
      "",
      bundled,
      new Set(Object.keys(demoControls)),
    );
    expect(filtered.delay?.value).toBe(0);
    expect(filtered.lengthEnd?.supplied).toBe(false);
    expect(filtered.duration?.value).toBe(5);
  });

  it("bundles types using preview glob keys like the docs app", async () => {
    const demoVue = appPathToPreviewGlobKey(
      "../../packages/registry/src/reka/examples/border-beam/basic.vue",
    );
    const beamIndex = appPathToPreviewGlobKey(
      "../../packages/registry/src/reka/components/border-beam/index.ts",
    );
    const beamTypes = appPathToPreviewGlobKey(
      "../../packages/registry/src/reka/components/border-beam/types.ts",
    );
    const registryRoot = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../../../packages/registry/src/reka",
    );
    const files: Record<string, string> = {
      [beamIndex]: readFileSync(resolve(registryRoot, "components/border-beam/index.ts"), "utf8"),
      [beamTypes]: readFileSync(resolve(registryRoot, "components/border-beam/types.ts"), "utf8"),
    };
    const load = async (path: string) => files[path];

    const entry = resolveRelativeImportPath(demoVue, "../../components/border-beam");
    const bundled = await bundlePreviewTypeSources(entry, load);
    const demo = readFileSync(resolve(registryRoot, "examples/border-beam/basic.vue"), "utf8");
    const controls = inferControlsFromSource(demo, "", bundled);

    expect(controls.delay?.value).toBe(0);
    expect(controls.lengthEnd?.supplied).toBe(false);
    expect(controls.color?.value).toBe("#41b883");
  });
});
