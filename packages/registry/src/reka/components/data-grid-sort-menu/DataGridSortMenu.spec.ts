import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";

import { DataGridSortMenu } from ".";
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
      return () => h(DataGridSortMenu, { grid });
    }),
    { attachTo: document.body },
  );
  return { grid, wrapper };
}

describe("DataGridSortMenu", () => {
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

  it("shows how many columns sort the grid", async () => {
    const { grid, wrapper } = setup();
    expect(wrapper.text()).toBe("Sort");
    grid.table.setSorting([{ id: "name", desc: true }]);
    await nextTick();
    expect(wrapper.text()).toContain("1");
    wrapper.unmount();
  });
});
