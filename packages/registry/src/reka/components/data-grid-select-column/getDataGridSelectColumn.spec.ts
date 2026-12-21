import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";

import { getDataGridSelectColumn } from ".";
import { DataGrid, useDataGrid } from "../data-grid";
import type { DataGridInstance } from "../data-grid";

type Person = { id: string; name: string };

function setup() {
  let grid!: DataGridInstance<Person>;
  const wrapper = mount(
    defineComponent(() => {
      grid = useDataGrid<Person>({
        data: [{ id: "a", name: "Ada" }],
        columns: [getDataGridSelectColumn<Person>(), { accessorKey: "name", header: "Name" }],
        getRowId: (person) => person.id,
      });
      return () => h(DataGrid, { grid: grid as unknown as DataGridInstance });
    }),
    { attachTo: document.body },
  );
  return { grid, wrapper };
}

describe("getDataGridSelectColumn", () => {
  beforeEach(() => {
    // jsdom has no layout, so the virtual rows need a size to render.
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(600);
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(800);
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
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("selects a row with its checkbox", async () => {
    const { grid, wrapper } = setup();
    // Keep the element that was found: the virtual rows can render again between two lookups.
    const checkbox = await vi.waitFor(() => {
      const found = document.querySelector<HTMLElement>('[aria-label="Select row 1"]');
      expect(found).not.toBeNull();
      return found!;
    });
    checkbox.click();
    expect(grid.table.getSelectedRowIds()).toEqual(["a"]);
    wrapper.unmount();
  });
});
