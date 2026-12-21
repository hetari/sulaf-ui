import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DataGridRuleMenu } from ".";
import type { DataGridColumn } from "../data-grid";

const columns = ["name", "age"].map((id) => ({ id, columnDef: {} })) as DataGridColumn[];

describe("DataGridRuleMenu", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it("adds a rule for the first column that has none", async () => {
    const wrapper = mount(DataGridRuleMenu, {
      attachTo: document.body,
      props: {
        columns,
        createRule: (column: DataGridColumn) => ({ id: column.id }),
        label: "Rules",
        title: "Rules",
        emptyTitle: "No rules",
        modelValue: [{ id: "name" }],
      },
    });
    await wrapper.find("button").trigger("click");
    // The popover needs more than one tick to render.
    const add = await vi.waitFor(() => {
      const found = [...document.querySelectorAll<HTMLElement>("button")].find(
        (button) => button.textContent?.trim() === "Add",
      );
      expect(found).toBeDefined();
      return found!;
    });
    add.click();
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([[{ id: "name" }, { id: "age" }]]);
    wrapper.unmount();
  });
});
