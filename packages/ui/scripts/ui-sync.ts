import { readFileSync } from "node:fs";

import { addUpstream, upstreamList } from "./shadcn";

const names = readFileSync(upstreamList, "utf8").split("\n").filter(Boolean);
if (!names.length) process.exit(0);
await addUpstream(names);
