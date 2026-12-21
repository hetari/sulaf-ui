import { resolve } from "node:path";

import { defineNuxtModule } from "@nuxt/kit";

import { resolveSourcesConfig } from "../../app/lib/sources/resolve-config";
import type { SourcesConfig } from "../../app/lib/sources/types";
import { writeGeneratedModules } from "../../app/lib/sources/write-generated";

export default defineNuxtModule<SourcesConfig>({
  meta: {
    name: "shadcn-docs-sources",
    configKey: "sources",
  },
  defaults: {},
  async setup(_options, nuxt) {
    const resolved = resolveSourcesConfig(nuxt.options.sources as SourcesConfig | undefined);

    async function regenerate() {
      await writeGeneratedModules(resolved, nuxt.options.rootDir);
    }

    await regenerate();
    nuxt.hook("prepare:types", regenerate);
    nuxt.hook("build:before", regenerate);

    if (!nuxt.options.dev) return;

    // Vite watches only files it has already loaded, and the registry is outside this app.
    // So a new demo was not seen until you restarted the server. Watch the demo folders,
    // and reload the preview list when a demo file is added or removed.
    const watchDirs = resolved.demoRoots.map((root) =>
      resolve(nuxt.options.rootDir, root.split("*")[0] ?? root),
    );

    nuxt.hook("vite:serverCreated", (server) => {
      server.watcher.add(watchDirs);

      const onChange = (file: string) => {
        const path = file.replaceAll("\\", "/");
        if (!path.includes("/examples/") || !path.endsWith(".vue")) return;
        const target = resolve(nuxt.options.rootDir, "app/generated/preview-globs.ts");
        for (const mod of server.moduleGraph.getModulesByFile(target) ?? []) {
          server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", onChange);
      server.watcher.on("unlink", onChange);
    });
  },
});
