/**
 * Consumer e2e: build the registry, serve it as production would, then install every item with a
 * real `shadcn-vue add` into a fresh copy of a fixture app and typecheck and build the result.
 *
 * `--only=<label or part of one>` picks rows. `--preset=<name>` applies a preset to the picked rows.
 */
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { parseArgs } from "node:util";

import { execa } from "execa";
import { join, relative, resolve } from "pathe";
import sirv from "sirv";
import { glob } from "tinyglobby";

import { PHYSICAL_CLASS } from "../packages/registry/scripts/regexp/items";

// Installs, builds and assertions run one at a time, so the log reads in order.
// oxlint-disable no-await-in-loop

type Row = {
  fixture: "nuxt" | "vite";
  icons: "lucide" | "tabler";
  preset?: string;
  /** `rtl`: install into an RTL project. `apply`: a later preset switch must not touch our files. */
  extra?: "rtl" | "apply";
};

const MATRIX: Row[] = [
  { fixture: "nuxt", icons: "lucide" },
  { fixture: "nuxt", icons: "tabler" },
  { fixture: "nuxt", icons: "lucide", preset: "nova" },
  { fixture: "vite", icons: "lucide" },
  { fixture: "vite", icons: "tabler" },
  { fixture: "nuxt", icons: "lucide", extra: "rtl" },
  { fixture: "nuxt", icons: "lucide", extra: "apply" },
];

/** Where each fixture keeps its source, and the items it cannot use. */
const FIXTURES = {
  nuxt: { source: "app", skip: [] as string[] },
  vite: { source: "src", skip: ["github-stars-nuxt"] },
};

/** The folder the CLI picks from a file's type (ADR-0003, S1). */
const TARGET: Record<string, string> = {
  "registry:ui": "components/ui",
  "registry:component": "components",
  "registry:block": "components",
  "registry:hook": "composables",
  "registry:lib": "lib",
};

/** What the CLI swaps `@lucide/vue` for. */
const ICON_PACKAGE = { lucide: "@lucide/vue", tabler: "@tabler/icons-vue" };

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "packages/registry/dist");
// What gets served: a private copy, so another build in this repo cannot swap it mid-run.
const served = await mkdtemp(join(tmpdir(), "sulaf-e2e-registry-"));
const readJson = async <T>(path: string) => JSON.parse(await readFile(path, "utf8")) as T;

const { values: args } = parseArgs({
  options: { only: { type: "string" }, preset: { type: "string" } },
});

const labelOf = ({ fixture, icons, preset, extra }: Row) =>
  [fixture, icons, preset ?? "default", ...(extra ? [extra] : [])].join(" / ");

// An exact label picks one row, so CI's "… / default" does not also run "… / default / rtl".
const exact = MATRIX.filter((row) => labelOf(row) === args.only);
const rows = exact.length
  ? exact
  : MATRIX.filter((row) => !args.only || labelOf(row).includes(args.only));
if (!rows.length) {
  console.error(`No row matches "${args.only}". Rows:\n${MATRIX.map(labelOf).join("\n")}`);
  process.exit(1);
}

const run = (file: string, commandArgs: string[], cwd: string, env: Record<string, string> = {}) =>
  execa(file, commandArgs, {
    cwd,
    stdio: "inherit",
    env: {
      CI: "1",
      NODE_OPTIONS: [
        process.env.NODE_OPTIONS,
        "--network-family-autoselection-attempt-timeout=5000",
      ]
        .filter(Boolean)
        .join(" "),
      ...env,
    },
  });

const shadcn = (commandArgs: string[], cwd: string) =>
  run(resolve(root, "packages/registry/node_modules/.bin/shadcn-vue"), commandArgs, cwd);

const buildRegistry = (env: Record<string, string> = {}) =>
  run("pnpm", ["turbo", "run", "build", "--filter=@sulaf/registry"], root, env);

type BuiltItem = { dependencies?: string[]; files: { path: string; type: string }[] };

/** Run one row in an empty copy of its fixture. Throws on the first broken promise. */
async function check(row: Row, preset: string | undefined, dir: string, registry: string) {
  const { source, skip } = FIXTURES[row.fixture];
  const generated = ["node_modules", ".nuxt", ".output", ".data", "dist"];
  const fixture = resolve(root, "e2e/fixtures", row.fixture);
  await cp(fixture, dir, {
    recursive: true,
    // Leftovers of a manual install in the fixture must not hide a missing file.
    filter: (path) => {
      const parts = relative(fixture, path).split("/");
      const installed = parts[0] === source && ["components", "composables"].includes(parts[1]!);
      return !installed && !parts.some((part) => generated.includes(part));
    },
  });
  await run("pnpm", ["install"], dir);

  const configFile = join(dir, "components.json");
  const config = await readJson<Record<string, unknown>>(configFile);
  config.iconLibrary = row.icons;
  config.rtl = row.extra === "rtl";
  await writeFile(configFile, `${JSON.stringify(config, null, 2)}\n`);
  if (preset) await shadcn(["apply", preset, "--yes"], dir);

  // `id` is the path under /r/: `reka/<name>`, or `<name>` for a shared item.
  const index = await readJson<{ id: string; name: string }[]>(resolve(served, "r/index.json"));
  const ids = index.filter((item) => !skip.includes(item.name)).map((item) => item.id);
  await shadcn(["add", ...ids.map((id) => `${registry}/${id}.json`), "--yes", "--overwrite"], dir);

  // The product promises.
  const installed = await readJson<Record<string, Record<string, string>>>(
    join(dir, "package.json"),
  );
  const packages = { ...installed.dependencies, ...installed.devDependencies };
  const itemFiles: string[] = [];
  for (const id of ids) {
    const item = await readJson<BuiltItem>(resolve(served, `r/${id}.json`));
    for (const dependency of item.dependencies ?? []) {
      const expected = dependency === ICON_PACKAGE.lucide ? ICON_PACKAGE[row.icons] : dependency;
      if (!packages[expected]) throw new Error(`${id}: dependency ${expected} was not installed`);
    }
    for (const { path, type } of item.files) {
      // `src/<kind>/<item>/<file>` installs as `<folder for its type>/<item>/<file>`.
      itemFiles.push(join(dir, source, TARGET[type]!, ...path.split("/").slice(2)));
    }
  }
  // Reading throws if a file is missing or landed somewhere else.
  const before = await Promise.all(itemFiles.map((file) => readFile(file, "utf8")));

  for (const file of await glob(`${source}/**/*.{vue,ts}`, { cwd: dir, absolute: true })) {
    const text = await readFile(file, "utf8");
    if (text.includes("@sulaf/")) throw new Error(`${file} leaks a monorepo import (@sulaf/...)`);
    if (row.icons !== "lucide" && text.includes(ICON_PACKAGE.lucide)) {
      throw new Error(`${file} still imports ${ICON_PACKAGE.lucide}`);
    }
  }

  if (row.extra === "rtl") {
    before.forEach((text, i) => {
      const physical = text
        .split("\n")
        .find((line) => PHYSICAL_CLASS.test(line) && !line.includes("rtl-ok"));
      if (physical) throw new Error(`${itemFiles[i]}: physical class in RTL: ${physical.trim()}`);
    });
  }

  if (row.extra === "apply") {
    await shadcn(["apply", "maia", "--yes"], dir);
    const after = await Promise.all(itemFiles.map((file) => readFile(file, "utf8")));
    const changed = itemFiles.filter((_, i) => before[i] !== after[i]);
    if (changed.length) throw new Error(`\`apply\` rewrote:\n${changed.join("\n")}`);
  }

  await run("pnpm", ["run", "typecheck"], dir);
  await run("pnpm", ["run", "build"], dir);
}

// Listen first: the port is baked into the URLs that items use to depend on each other.
let serve: ReturnType<typeof sirv> | undefined;
const server = createServer((req, res) => serve!(req, res));
await new Promise<void>((done) => server.listen(0, "localhost", done));
const registry = `http://localhost:${(server.address() as AddressInfo).port}/r`;

const failed: string[] = [];
try {
  await buildRegistry({ SULAF_REGISTRY_URL: registry });
  await cp(dist, served, { recursive: true });
  serve = sirv(served, { dev: true });

  // One row at a time: each one installs and builds a whole app.
  for (const row of rows) {
    const label = labelOf({ ...row, preset: args.preset ?? row.preset });
    process.stdout.write(`\n=== ${label} ===\n`);
    const dir = await mkdtemp(join(tmpdir(), "sulaf-e2e-"));
    try {
      await check(row, args.preset ?? row.preset, dir, registry);
    } catch (error) {
      failed.push(label);
      console.error(`FAILED ${label}:`, error);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  }
} finally {
  server.close();
  await rm(served, { recursive: true, force: true });
  // Do not leave `localhost` URLs in dist, where a deploy or the docs server would pick them up.
  await buildRegistry();
}

process.stdout.write(
  failed.length ? `\ne2e FAILED:\n${failed.join("\n")}\n` : `\ne2e OK (${rows.length} rows)\n`,
);
process.exit(failed.length ? 1 : 0);
