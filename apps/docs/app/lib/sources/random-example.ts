import { readdirSync } from "node:fs";

import { fromRoot } from "../../../shared/from-root";
import { REGISTRY_SRC } from "../../../shared/repo-paths";

const componentsDir = fromRoot(`${REGISTRY_SRC}/reka/components`);

const names = readdirSync(componentsDir, { recursive: true, encoding: "utf8" })
  .map((file) => file.replaceAll("\\", "/"))
  .filter((file) => file.includes("/examples/") && file.endsWith(".vue"))
  .map((file) => file.replace("/examples/", "/").slice(0, -".vue".length));

/** Content name of one Reka registry example, picked at random, such as `border-beam/basic`. */
export const exampleName = names[Math.floor(Math.random() * names.length)]!;
