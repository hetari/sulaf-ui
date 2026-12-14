import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const examplesDir = resolve(
  import.meta.dirname,
  "../../../../../packages/registry/src/reka/examples",
);

const names = readdirSync(examplesDir, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".vue"))
  .map((file) => file.replaceAll("\\", "/").slice(0, -".vue".length));

/** Content name of one Reka registry example, picked at random, such as `border-beam/basic`. */
export const exampleName = names[Math.floor(Math.random() * names.length)]!;
