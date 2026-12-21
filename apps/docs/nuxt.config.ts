import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { MagicRegExpTransformPlugin } from "magic-regexp/transform";

import { SECTION_LIST } from "../../packages/registry/scripts/categories";
import { NAVIGATION } from "./app/lib/navigation";
import { payloadExtractionForNuxtCommand } from "./app/lib/nuxt-payload-extraction";
import { siteConfig } from "./app/lib/siteConfig";
import { fromRoot } from "./shared/from-root";
import { REKA_UI_CHUNK_RE, VUE_VENDOR_CHUNK_RE } from "./shared/regexp/path";
import { INSTALL_TABS_RE } from "./shared/regexp/surface";
import { REGISTRY_DIST, REGISTRY_SRC, UI_SRC } from "./shared/repo-paths";
import { categoryRedirects, flatRedirects } from "./shared/utils/content-pages";
import { expandReferences } from "./shared/utils/item-reference";

/** The `sources` options take paths from this app, not absolute ones. */
const fromApp = (path: string) => `../../${path}`;
const CONTENT_DIR = fileURLToPath(new URL("./content", import.meta.url));

const compilerSfcEsmBrowser = fileURLToPath(
  new URL("./node_modules/@vue/compiler-sfc/dist/compiler-sfc.esm-browser.js", import.meta.url),
);

function getAllMdFiles(dirPath: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dirPath)) {
    const full = join(dirPath, entry);
    if (statSync(full).isDirectory()) getAllMdFiles(full, files);
    else if (entry.endsWith(".md")) files.push(full);
  }
  return files;
}

function computeDocsVersion(): string {
  try {
    const hash = createHash("md5");
    for (const file of getAllMdFiles(CONTENT_DIR).sort())
      hash.update(`${file}:${statSync(file).mtimeMs}`);
    return hash.digest("hex").slice(0, 8);
  } catch {
    return "unknown";
  }
}

const DOCS_VERSION = computeDocsVersion();

// Registry bases (`<REGISTRY_SRC>/<base>/`) whose demos and components the docs load.
// A new primitive library adds its folder name here.
const REGISTRY_BASES = ["reka", "shared"];
/** `<REGISTRY_SRC>/<base>/<folder>` for each base that has that folder, from the repo root. */
const registryFolders = (folder: string) =>
  REGISTRY_BASES.map((base) => `${REGISTRY_SRC}/${base}/${folder}`).filter((path) =>
    existsSync(fromRoot(path)),
  );
/** Item kinds whose items can hold an `examples/` folder of demos. */
const DEMO_KINDS = ["ui", "blocks", "components", "hooks", "lib", "styles"];

// The docs pages write a placeholder. Each build fills in the URL it serves the registry from.
const REGISTRY_URL_PLACEHOLDER = "<NUXT_PUBLIC_REGISTRY_URL>";
const registryUrl =
  process.env.NUXT_PUBLIC_REGISTRY_URL || process.env.SULAF_REGISTRY_URL || `${siteConfig.url}/r`;

/** The site itself. The MCP server and the agent pages are on the same host as the registry. */
const siteUrl = process.env.NUXT_SITE_URL || new URL(registryUrl).origin;
const SITE_URL_PLACEHOLDER = "<NUXT_SITE_URL>";
const AI_PAGE = "/docs/getting-started/ai-agents";

/** Markdown that the registry build generates from the source of each item. */
const referenceFile = fromRoot(`${REGISTRY_DIST}/docs/item-reference.json`);
const references = existsSync(referenceFile) ? readFileSync(referenceFile, "utf8") : "{}";

const LLMS_DESCRIPTION =
  "Vue and Nuxt components, blocks, hooks and themes you install with the shadcn-vue CLI.";

const tooltipBarrelTypeShim = fileURLToPath(
  new URL("./app/types/tooltip-barrel-shim.ts", import.meta.url),
);

const popoverBarrelTypeShim = fileURLToPath(
  new URL("./app/types/popover-barrel-shim.ts", import.meta.url),
);

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: import.meta.env.DEV },

  devServer: {
    host: "localhost",
  },

  typescript: {
    tsConfig: {
      exclude: ["**/*.test.ts", "**/*.spec.ts"],
      include: ["../app/types/reka-floating-content.d.ts"],
      compilerOptions: {
        paths: {
          "../app/components/ui/tooltip/index": [tooltipBarrelTypeShim],
          "../app/components/ui/tooltip/index.ts": [tooltipBarrelTypeShim],
          "../../app/components/ui/tooltip/index": [tooltipBarrelTypeShim],
          "../../app/components/ui/tooltip/index.ts": [tooltipBarrelTypeShim],
          "@/components/ui/tooltip": [tooltipBarrelTypeShim],
          "@/components/ui/tooltip/index": [tooltipBarrelTypeShim],
          "@sulaf/ui/components/ui/tooltip": [tooltipBarrelTypeShim],
          "@sulaf/ui/components/ui/tooltip/index": [tooltipBarrelTypeShim],
          "@sulaf/ui/components/ui/popover": [popoverBarrelTypeShim],
          "@sulaf/ui/components/ui/popover/index": [popoverBarrelTypeShim],
        },
      },
    },
  },

  modules: [
    "./modules/sources",
    "@vueuse/nuxt",
    "@nuxtjs/color-mode",
    "@nuxt/a11y",
    "@nuxt/hints",
    "nuxt-og-image",
    "@nuxt/content",
    "nuxt-llms",
    "@nuxtjs/mcp-toolkit",
    "nuxt-shiki",
    "@nuxt/fonts",
    "@nuxt/image",
  ],

  alias: {
    "@sulaf/ui": fromRoot(UI_SRC),
    "@sulaf/registry": fromRoot(REGISTRY_SRC),
    "@sulaf/registry-dist": fromRoot(REGISTRY_DIST),
    "@vue/compiler-sfc": compilerSfcEsmBrowser,
  },

  build: {
    transpile: ["vue-sonner", "@sulaf/ui", "@sulaf/registry", "motion-v"],
  },

  sources: {
    // `*` is the item: the demo `foo/basic` is `foo/examples/basic.vue`.
    demoRoots: DEMO_KINDS.flatMap(registryFolders).map((path) => fromApp(`${path}/*/examples`)),
    uiRoots: [fromApp(`${UI_SRC}/components/ui`)],
    componentRoots: registryFolders("components").map(fromApp),
    installRoots: [fromApp(UI_SRC), fromApp(REGISTRY_SRC)],
    specifiers: {
      "@sulaf/ui/": fromApp(UI_SRC),
      "@sulaf/registry/": fromApp(REGISTRY_SRC),
      "@/": "app",
      "~/": "app",
    },
  },

  runtimeConfig: {
    docsVersion: DOCS_VERSION,
    public: {
      registryUrl,
    },
  },

  routeRules: {
    "/": { prerender: true },
    "/docs": { redirect: NAVIGATION.main.docs.href },
    "/docs/introduction": { redirect: NAVIGATION.main.docs.href },
    // Pages that moved into a category folder keep their old flat URL.
    ...Object.fromEntries(
      Object.entries(flatRedirects(`${CONTENT_DIR}/docs`)).map(([from, to]) => [
        from,
        { redirect: { to, statusCode: 301 } },
      ]),
    ),
    // Category URLs have no page, so they open their section.
    ...Object.fromEntries(
      Object.entries(categoryRedirects(`${CONTENT_DIR}/docs`, SECTION_LIST)).map(([from, to]) => [
        from,
        { redirect: to },
      ]),
    ),
    // Pages only change with a deploy, so build them once.
    "/docs/**": { prerender: true },
    "/raw/**": {
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
    },
  },

  site: {
    url:
      process.env.NUXT_SITE_URL ||
      (process.env.NODE_ENV === "production" ? siteConfig.url : undefined),
    name: siteConfig.name,
    description: siteConfig.description,
  },

  ogImage: {
    defaults: {
      width: 1200,
      height: 630,
    },
  },

  // Registers the provider that serves a file as it is, for SVGs such as the logo.
  image: { none: {} },

  css: ["vue-sonner/style.css", "~/assets/css/main.css"],

  vite: {
    // Compile these when `nuxt dev` starts, not on the first click.
    server: {
      warmup: {
        clientFiles: [
          "./components/**/*.vue",
          "./pages/**/*.vue",
          fromRoot(`${REGISTRY_SRC}/*/components/**/*.{vue,ts}`),
          fromRoot(`${REGISTRY_SRC}/*/*/*/examples/**/*.vue`),
          fromRoot(`${UI_SRC}/components/ui/**/*.{vue,ts}`),
          `!**/*.{test,spec}.ts`,
          `!**/item.ts`,
        ],
      },
    },
    resolve: {
      // The registry and the docs app resolve two copies of vue-sonner. Each copy has its own
      // toast store, so a toast from a demo never reached the Toaster. Use one copy.
      dedupe: ["vue-sonner"],
      alias: {
        "@vue/compiler-sfc": compilerSfcEsmBrowser,
      },
    },
    build: {
      chunkSizeWarningLimit: 1024,
      rolldownOptions: {
        checks: {
          bundlerTimings: false,
          pluginTimings: false,
        },
        output: {
          codeSplitting: {
            groups: [
              { name: "vue-vendor", test: VUE_VENDOR_CHUNK_RE },
              { name: "reka-ui", test: REKA_UI_CHUNK_RE },
            ],
          },
        },
      },
    },
    optimizeDeps: {
      include: [
        "@lucide/vue",
        "cn",
        "reka-ui",
        "vue-sonner",
        "shiki/langs/astro.mjs",
        "shiki/langs/bash.mjs",
        "shiki/langs/html.mjs",
        "shiki/langs/javascript.mjs",
        "shiki/langs/js.mjs",
        "shiki/langs/json.mjs",
        "shiki/langs/markdown.mjs",
        "shiki/langs/md.mjs",
        "shiki/langs/toml.mjs",
        "shiki/langs/ts.mjs",
        "shiki/langs/tsx.mjs",
        "shiki/langs/typescript.mjs",
        "shiki/langs/vue.mjs",
        "shiki/langs/yaml.mjs",
        "shiki/themes/github-dark.mjs",
        "shiki/themes/github-light-default.mjs",
        "shiki/themes/min-dark.mjs",
        "shiki/themes/min-light.mjs",
      ],
    },
    plugins: [
      tailwindcss(),
      // Not `magic-regexp/nuxt`: it auto-imports every export, and its `sticky` flag ("y") clashes
      // with Reka's `sticky` prop, which makes `vue-tsc` type those props as `never`.
      MagicRegExpTransformPlugin.vite(),
      // @nuxtjs/mdc adds nested optimizeDeps entries (including `extend`, which it does not depend on).
      // They cannot resolve from this app, so Vite warns NUXT_B7002 on every dev start.
      {
        name: "sulaf:drop-unresolvable-mdc-deps",
        enforce: "post" as const,
        config(config: { optimizeDeps?: { include?: string[] } }) {
          const include = config.optimizeDeps?.include;
          if (!include?.length) return;
          for (let index = include.length - 1; index >= 0; index -= 1) {
            if (include[index]?.includes("@nuxtjs/mdc >")) include.splice(index, 1);
          }
        },
      },
    ],
  },

  components: [
    {
      path: fromRoot(`${UI_SRC}/components/ui`),
      pathPrefix: false,
      extensions: ["vue"],
    },
    ...registryFolders("components").map((path) => ({
      path: fromRoot(path),
      pathPrefix: false,
      extensions: ["vue"],
      global: true,
      ignore: ["**/*.spec.vue", "**/examples/**"],
    })),
    {
      path: "~/components",
      ignore: ["_internal/*", "_internal/**/*", "examples/*", "examples/**/*"],
    },
    { path: "~/components/content", global: true, pathPrefix: false },
  ],

  shiki: {
    defaultTheme: {
      light: "min-light",
      dark: "min-dark",
    },
    bundledLangs: [
      "ts",
      "tsx",
      "js",
      "vue",
      "html",
      "json",
      "bash",
      "astro",
      "toml",
      "yaml",
      "md",
      "markdown",
    ],
  },

  fonts: {
    providers: {
      adobe: false,
      bunny: false,
      fontshare: false,
      fontsource: false,
      google: false,
      googleicons: false,
    },
    defaults: {
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
    },
    families: [
      {
        name: "Geist",
        global: true,
        src: "/fonts/Geist-Variable.woff2",
        weight: "400 600",
      },
      {
        name: "Geist Mono",
        global: true,
        src: "/fonts/GeistMono-Variable.woff2",
        weight: "400 600",
      },
    ],
  },

  content: {
    build: {
      markdown: {
        highlight: false,
        toc: {
          // h2–h6 (mdc `toc.depth` max is 5)
          depth: 5,
          // headings inside MDC blocks (doc-tabs, steps, …)
          searchDepth: 4,
        },
        // Content keeps a parsed page until the page or these options change. Generated text comes
        // from outside the page, so a change there must count too. Content ignores the key.
        ...{ generated: createHash("md5").update(references).update(registryUrl).digest("hex") },
      },
    },
    experimental: { sqliteConnector: "better-sqlite3" },
  },

  // /llms.txt and /llms-full.txt, built from the docs pages.
  llms: {
    domain: siteUrl,
    title: "Sulaf",
    description: LLMS_DESCRIPTION,
    full: { title: "Sulaf – Full Documentation", description: LLMS_DESCRIPTION },
    sections: [
      {
        title: "Item reference",
        description:
          "One page per item: install command, the API read from the source, an example.",
        links: [
          {
            title: "All items",
            description: "Links to every page",
            href: `${siteUrl}/md/index.md`,
          },
        ],
      },
      {
        title: "Contact",
        description: "Social networks",
        links: [
          { title: "GitHub", description: "GitHub repository", href: siteConfig.links.github },
          { title: "X", description: "X account", href: siteConfig.links.x },
        ],
      },
    ],
  },

  // The MCP server at /mcp. Its tools are in `server/mcp/`. It reads the same build as the registry
  // and the docs, so an agent cannot get the API of another release.
  mcp: {
    name: "sulaf",
    version: DOCS_VERSION,
    description: LLMS_DESCRIPTION,
    browserRedirect: AI_PAGE,
    instructions: `Sulaf is a shadcn-vue registry for Vue 3 and Nuxt. Its items are source code that the shadcn-vue CLI copies into a project; there is no npm package to import.

1. Before you write UI by hand, call search-items with the need.
2. Call get-item before you use an item. Use only the props, events, slots and exports it lists.
3. Install with the command from get-item. Never paste the source, and never edit files in components/ui.
4. If no item fits, use shadcn-vue.
5. For anything shadcn-vue provides, such as a tooltip, hover card or dropdown menu, use shadcn-vue, not a Sulaf CSS utility such as hover-intent.`,
  },

  nitro: {
    // The MCP tools get the request with `useEvent()`.
    experimental: { asyncContext: true },
    serverAssets: [{ baseName: "registry", dir: fromRoot(`${REGISTRY_DIST}/docs`) }],
    alias: {
      "@vue/compiler-sfc": compilerSfcEsmBrowser,
    },
    // The registry and the agent files ship inside the docs deployment, so they cannot disagree.
    publicAssets: [
      {
        dir: fromRoot(`${REGISTRY_DIST}/r`),
        baseURL: "/r",
        maxAge: 300,
        // The dev server matches "/r" as a bare prefix, so without this it answers
        // every path starting with "r" (such as /raw/**) with an empty 404.
        fallthrough: process.env.NODE_ENV === "development",
      },
      { dir: fromRoot(`${REGISTRY_DIST}/md`), baseURL: "/md", maxAge: 300 },
    ],
    routeRules: {
      // CLIs ignore CORS; browser tools need it.
      "/r/**": {
        headers: {
          "access-control-allow-origin": "*",
          "cache-control": "public, max-age=300",
        },
      },
      "/md/**": {
        headers: {
          "content-type": "text/markdown; charset=utf-8",
          "access-control-allow-origin": "*",
        },
      },
    },
    externals: { inline: ["vue"] },
    devStorage: {
      cache: { driver: "memory" },
    },
    rollupConfig: {
      onwarn(warning, rollupWarn) {
        if (warning.code === "UNUSED_EXTERNAL_IMPORT") return;
        if (
          !["CIRCULAR_DEPENDENCY", "EVAL"].includes(warning.code || "") &&
          !warning.message?.includes("Unsupported source map comment")
        ) {
          rollupWarn(warning);
        }
      },
    },
    prerender: {
      crawlLinks: true,
      routes: ["/"],
      // The MCP routes need a live server, and their links are on a docs page.
      ignore: ["/mcp"],
      failOnError: false,
      autoSubfolderIndex: false,
    },
  },

  prerender: {
    crawlLinks: true,
    routes: ["/"],
  },

  experimental: {
    routeTypedFetch: true,
    strictRouteTypes: true,
    staticRoutes: true,
    ssrErrorBoundary: true,
    early404: true,
    prerenderErrorPages: true,
    navigateToEarlyReturn: true,
    extractSerializablePageMeta: true,
    inlineErrorRendering: true,
    payloadExtraction: payloadExtractionForNuxtCommand(process.argv),
    ssrStreaming: false,
    prefetchPreloadTags: import.meta.env.PROD,
    defaults: {
      navigateTo: {
        noopener: true,
      },
    },
  },

  app: {
    head: {
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      meta: [
        {
          name: "keywords",
          content: "Nuxt,Vue,Tailwind CSS,Components,shadcn",
        },
      ],
    },
  },

  hooks: {
    "content:file:beforeParse"({ file }) {
      if (!file.path?.endsWith(".md")) return;
      // The install command is real Markdown, so Copy Page, llms.txt and search have it too.
      file.body = expandReferences(file.body, JSON.parse(references))
        .replace(
          INSTALL_TABS_RE,
          (_match, line: string, item: string) =>
            `${line}\n\`\`\`bash\nnpx shadcn-vue@latest add ${registryUrl}/${item}.json\n\`\`\``,
        )
        .replaceAll(REGISTRY_URL_PLACEHOLDER, registryUrl)
        .replaceAll(SITE_URL_PLACEHOLDER, siteUrl);
    },
    "content:file:afterParse"({ file, content }) {
      if (file.path?.endsWith(".md")) {
        try {
          content.lastUpdated = statSync(file.path).mtime.toISOString();
        } catch {
          // ignore
        }
      }
    },
  },
});
