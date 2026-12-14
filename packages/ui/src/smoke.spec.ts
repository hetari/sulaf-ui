import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { Button } from "./components/ui/button";

// Not upstream's logic: this catches a bad `ui:sync`, a broken alias or a missing dependency.
const barrels = import.meta.glob("./components/ui/*/index.ts");
// Listed from the files, not from the barrels, so a deleted `index.ts` cannot just drop out.
const folders = [
  ...new Set(
    Object.keys(import.meta.glob("./components/ui/*/*.{vue,ts}")).map((path) =>
      path.slice(0, path.lastIndexOf("/")),
    ),
  ),
];

describe("@sulaf/ui", () => {
  it.each(folders)("%s imports cleanly", async (folder) => {
    const barrel = barrels[`${folder}/index.ts`];
    expect(barrel, `${folder} has no index.ts`).toBeDefined();
    await expect(barrel!()).resolves.toBeDefined();
  });

  it("renders a Button", () => {
    expect(mount(Button, { slots: { default: "Hi" } }).text()).toBe("Hi");
  });
});
