import { describe, expect, it } from "vitest";

import { NAVIGATION, buildNavGroups } from "./navigation";
import type { NavigationItem } from "./navigation";

const page = (path: string, extra: Partial<NavigationItem> = {}) => ({
  title: path,
  path,
  ...extra,
});

const root: NavigationItem = {
  title: "Docs",
  path: "/docs",
  children: [
    { title: "Start", path: "/docs/start", children: [page("/a"), page("/b", { soon: true })] },
    {
      title: "Components",
      path: "/docs/components",
      children: [page("/index", { hide: true }), page("/c"), page("/d")],
    },
  ],
};

// No configured sections, so groups follow the content alone.
const config = {
  ...NAVIGATION,
  pinned: { label: "Pinned", paths: ["/b", "/a", "/missing"], files: [] },
  sections: {},
};

describe("buildNavGroups", () => {
  it("puts pinned pages first, in content order, and drops their empty folder", () => {
    const groups = buildNavGroups(root, config);
    expect(groups.map((group) => group.title)).toEqual(["Pinned", "Components"]);
    expect(groups[0]!.items).toEqual([page("/a"), page("/b", { soon: true })]);
  });

  it("lists pinned files after the pages, marked external", () => {
    const files = [{ title: "llms.txt", path: "/llms.txt" }];
    const groups = buildNavGroups(root, { ...config, pinned: { ...config.pinned, files } });
    expect(groups[0]!.items.at(-1)).toEqual({ ...files[0], external: true });
  });

  it("leaves out hidden pages and hidden groups", () => {
    const withHiddenPage = buildNavGroups(root, { ...config, hiddenPages: ["/c"] });
    expect(withHiddenPage[1]!.items.map((item) => item.path)).toEqual(["/d"]);

    const withHiddenGroup = buildNavGroups(root, { ...config, hiddenGroups: ["components"] });
    expect(withHiddenGroup.map((group) => group.title)).toEqual(["Pinned"]);
  });

  it("groups pages by category, folds a family into one entry, and counts entries", () => {
    const tree: NavigationItem = {
      title: "Docs",
      path: "/docs",
      children: [
        {
          title: "Components",
          path: "/docs/components",
          children: [
            page("/docs/components/loose"),
            {
              title: "Inputs",
              path: "/docs/components/inputs",
              children: [
                page("/docs/components/inputs/mask-input"),
                {
                  title: "Button",
                  path: "/docs/components/inputs/button",
                  children: [
                    page("/docs/components/inputs/button", { title: "Button" }),
                    page("/docs/components/inputs/button/magnetic"),
                    page("/docs/components/inputs/button/stateful"),
                  ],
                },
              ],
            },
            {
              title: "Empty",
              path: "/docs/components/empty",
              children: [page("/x", { hide: true })],
            },
          ],
        },
      ],
    };
    const [components] = buildNavGroups(tree, {
      ...config,
      pinned: { ...config.pinned, paths: [] },
    });

    expect(components!.entries.map((entry) => entry.path)).toEqual(["/docs/components/loose"]);
    expect(components!.categories.map((category) => category.title)).toEqual(["Inputs"]);
    const [maskInput, button] = components!.categories[0]!.entries;
    expect(maskInput!.variants).toBeUndefined();
    expect(button!.path).toBe("/docs/components/inputs/button");
    expect(button!.variants!.map((variant) => variant.path)).toEqual([
      "/docs/components/inputs/button/magnetic",
      "/docs/components/inputs/button/stateful",
    ]);
    expect(components!.count).toBe(3);
    expect(components!.items).toHaveLength(5);
  });

  it("keeps an empty category with a soon overview, and marks a section of only those soon", () => {
    const tree: NavigationItem = {
      title: "Docs",
      path: "/docs",
      children: [
        {
          title: "Blocks",
          path: "/docs/blocks",
          children: [
            page("/docs/blocks", { stem: "docs/blocks/index" }),
            page("/docs/blocks/forms", {
              title: "Forms",
              soon: true,
              stem: "docs/blocks/forms/index",
            }),
          ],
        },
      ],
    };
    const [blocks] = buildNavGroups(tree, {
      ...config,
      pinned: { ...config.pinned, paths: ["/docs/blocks"] },
    }).slice(1);

    expect(blocks!.entries).toEqual([]);
    expect(blocks!.categories).toHaveLength(1);
    expect(blocks!.categories[0]).toMatchObject({ title: "Forms", soon: true, entries: [] });
    expect(blocks!.categories[0]!.overview?.path).toBe("/docs/blocks/forms");
    expect(blocks!.count).toBe(0);
    expect(blocks!.soon).toBe(true);
  });

  it("takes sections, their order and their categories from the config", () => {
    const tree: NavigationItem = {
      title: "Docs",
      path: "/docs",
      children: [
        {
          title: "folder title",
          path: "/docs/components",
          children: [
            {
              title: "inputs folder",
              path: "/docs/components/inputs",
              children: [page("/docs/components/inputs/mask-input")],
            },
            {
              title: "old",
              path: "/docs/components/old",
              children: [page("/docs/components/old/thing")],
            },
          ],
        },
      ],
    };
    const groups = buildNavGroups(tree, {
      ...config,
      pinned: { ...config.pinned, paths: [] },
      sections: {
        ai: { title: "AI", types: [], categories: { chat: "Chat", sdk: "SDK" } },
        components: {
          title: "Components",
          icon: "lucide:blocks",
          types: [],
          categories: { overlays: "Overlays", inputs: "Inputs" },
        },
      },
    });

    expect(groups.map((group) => group.title)).toEqual(["AI", "Components"]);
    const [ai, components] = groups;
    expect(ai!.soon).toBe(true);
    expect(ai!.categories.map((category) => [category.path, category.soon])).toEqual([
      ["/docs/ai/chat", true],
      ["/docs/ai/sdk", true],
    ]);
    expect(components!.icon).toBe("lucide:blocks");
    expect(components!.categories.map((category) => category.title)).toEqual([
      "Overlays",
      "Inputs",
    ]);
    expect(components!.categories[0]).toMatchObject({ soon: true, entries: [] });
    expect(components!.categories[1]!.entries.map((entry) => entry.path)).toEqual([
      "/docs/components/inputs/mask-input",
    ]);
    expect(components!.count).toBe(1);
  });
});
