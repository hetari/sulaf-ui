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

const config = {
  ...NAVIGATION,
  pinned: { label: "Pinned", paths: ["/b", "/a", "/missing"], files: [] },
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
});
