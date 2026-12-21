import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick } from "vue";

import { TreeView, TreeViewItem } from ".";

// jsdom has no ResizeObserver; the scroll area needs it.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

enableAutoUnmount(afterEach);

const items = [{ id: "src", children: [{ id: "app" }, { id: "main" }] }, { id: "readme" }];

async function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(
    defineComponent({
      components: { TreeView, TreeViewItem },
      setup: () => ({ props, items, getKey: (node: { id: string }) => node.id }),
      template: `<TreeView v-bind="props" :items="items" :get-key="getKey" aria-label="Files">
        <template #default="{ flattenItems }">
          <TreeViewItem v-for="item in flattenItems" :key="item._id" v-bind="item.bind">
            {{ item.value.id }}
          </TreeViewItem>
        </template>
      </TreeView>`,
    }),
    { attachTo: document.body },
  );
  await nextTick();
  const rows = () => wrapper.findAll("[data-slot=tree-view-item]");
  const names = () => rows().map((row) => row.text());
  return { wrapper, rows, names };
}

describe("TreeView", () => {
  it("names the tree and marks only parents as expandable", async () => {
    const { wrapper, rows } = await render();
    expect(wrapper.find("[role=tree]").attributes("aria-label")).toBe("Files");
    expect(rows().map((row) => row.attributes("aria-expanded"))).toEqual(["false", undefined]);
    expect(rows()[1]!.find("[data-slot=tree-view-item-chevron]").exists()).toBe(false);
  });

  it("opens and closes a branch with the arrow keys", async () => {
    const { rows, names } = await render();
    await rows()[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(names()).toEqual(["src", "app", "main", "readme"]);
    expect(rows()[1]!.attributes("aria-level")).toBe("2");
    await rows()[0]!.trigger("keydown", { key: "ArrowLeft" });
    expect(names()).toEqual(["src", "readme"]);
  });

  it("shows a partly selected parent with propagate and bubble select", async () => {
    const { rows } = await render({
      multiple: true,
      propagateSelect: true,
      bubbleSelect: true,
      defaultExpanded: ["src"],
    });
    await rows()[1]!.trigger("click");
    expect(rows()[1]!.attributes("aria-selected")).toBe("true");
    const mark = rows()[0]!.find("[data-slot=tree-view-item-indicator] svg");
    expect(mark.classes().join(" ")).toContain("minus");
    expect(rows()[0]!.attributes("aria-checked")).toBe("mixed");
  });

  it("animates only the rows that a user opens", async () => {
    const { rows } = await render();
    expect(rows()[1]!.classes()).not.toContain("starting:opacity-0");
    await rows()[0]!.trigger("keydown", { key: "ArrowRight" });
    const added = rows()[1]!.classes();
    expect(added).toContain("starting:opacity-0");
    // jsdom has no media queries, so check that all movement is behind `motion-safe:`.
    const movement = added.filter((name) => name.includes("translate-y") || name.includes("blur"));
    expect(movement.every((name) => name.startsWith("motion-safe:"))).toBe(true);
  });

  it("has no animation with disableAnimation", async () => {
    const { rows } = await render({ disableAnimation: true });
    await rows()[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(rows()[1]!.classes()).not.toContain("starting:opacity-0");
    const chevron = rows()[0]!.find("[data-slot=tree-view-item-chevron]").classes();
    expect(chevron.filter((name) => name.includes("transition"))).toEqual([]);
  });
});
