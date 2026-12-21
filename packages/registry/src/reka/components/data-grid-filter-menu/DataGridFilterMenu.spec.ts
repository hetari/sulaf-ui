import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";

import { DataGridFilterMenu } from ".";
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
      return () => h(DataGridFilterMenu, { grid });
    }),
    { attachTo: document.body },
  );
  return { grid, wrapper };
}

describe("DataGridFilterMenu", () => {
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

  it("shows how many columns filter the grid", async () => {
    const { grid, wrapper } = setup();
    expect(wrapper.text()).toBe("Filter");
    grid.table.setColumnFilters([{ id: "name", value: { operator: "contains", value: "a" } }]);
    await nextTick();
    expect(wrapper.text()).toContain("1");
    wrapper.unmount();
  });
});
