import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

import { rewriteImports } from "@sulaf/transforms";
import { execa } from "execa";
import { dirname, resolve } from "pathe";

import { type RegistryCss, mergeRegistryCssFromFiles } from "./css-to-registry";

const root = resolve(import.meta.dirname, "..");
const stage = resolve(root, "dist/.stage");

type RegistryFile = { path: string; type: string; target?: string };

type RegistryItem = {
  name: string;
  files: RegistryFile[];
  css?: RegistryCss;
  cssVars?: Record<string, Record<string, string>>;
};

const manual = JSON.parse(await readFile(resolve(root, "registry.manual.json"), "utf8")) as {
  items: RegistryItem[];
};

await Promise.all(
  manual.items.map(async (item) => {
    const cssFiles = item.files.filter((file) => file.path.endsWith(".css"));
    const otherFiles = item.files.filter((file) => !file.path.endsWith(".css"));

    if (cssFiles.length === 0) return;

    const sources = await Promise.all(
      cssFiles.map((file) => readFile(resolve(root, file.path), "utf8")),
    );
    item.css = mergeRegistryCssFromFiles(item.css, sources);
    item.files = otherFiles;

    for (const file of cssFiles) {
      // eslint-disable-next-line no-console
      console.log(`${item.name}: ${file.path} → registry item.css`);
    }
  }),
);

await rm(resolve(root, "dist"), { recursive: true, force: true });
await mkdir(stage, { recursive: true });

await Promise.all(
  manual.items.flatMap((item) =>
    item.files.map(async (file) => {
      const source = await readFile(resolve(root, file.path), "utf8");
      const { code, primitives } = rewriteImports(source, { file: file.path });
      // eslint-disable-next-line no-console
      console.log(
        `${item.name}: ${file.path}${primitives.length ? `  (primitives: ${primitives.join(", ")})` : ""}`,
      );
      const dest = resolve(stage, file.path);
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, code);
    }),
  ),
);

await writeFile(resolve(stage, "registry.json"), JSON.stringify(manual, null, 2));
await execa("shadcn-vue", ["build", "registry.json", "--output", "../r"], {
  cwd: stage,
  preferLocal: true,
  stdio: "inherit",
});
