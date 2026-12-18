import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";

import { DataGridViewMenu } from ".";
import { useDataGrid } from "../data-grid";
import type { DataGridInstance } from "../data-grid";

function setup() {
  let grid!: DataGridInstance;
  const wrapper = mount(
    defineComponent(() => {
      grid = useDataGrid({
        data: [{ id: "a", name: "Ada", age: 36 }],
        columns: [
          { accessorKey: "name", header: "Name" },
          { accessorKey: "age", header: "Age", meta: { variant: "number" } },
        ],
        getRowId: (row) => String((row as { id: string }).id),
      }) as unknown as DataGridInstance;
      return () => h(DataGridViewMenu, { grid });
    }),
    { attachTo: document.body },
  );
  return { grid, wrapper };
}

describe("DataGridViewMenu", () => {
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

  it("lists the columns, and hides one", async () => {
    const { grid, wrapper } = setup();
    await wrapper.find("button").trigger("click");
    // The popover needs more than one tick to render.
    const options = await vi.waitFor(() => {
      const found = [...document.querySelectorAll<HTMLElement>('[role="option"]')];
      expect(found).toHaveLength(2);
      return found;
    });
    expect(options.map((option) => option.textContent?.trim())).toEqual(["Name", "Age"]);
    grid.table.getColumn("name")?.toggleVisibility(false);
    await nextTick();
    expect(options[0]?.querySelector("svg")).toBeNull();
    wrapper.unmount();
  });
});
