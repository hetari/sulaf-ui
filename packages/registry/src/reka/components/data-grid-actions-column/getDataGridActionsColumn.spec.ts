import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";

import { getDataGridActionsColumn } from ".";
import { DataGrid, useDataGrid } from "../data-grid";
import type { DataGridInstance } from "../data-grid";

type Person = { id: string; name: string };

function setup() {
  let grid!: DataGridInstance<Person>;
  const wrapper = mount(
    defineComponent(() => {
      grid = useDataGrid<Person>({
        data: [{ id: "a", name: "Ada" }],
        columns: [
          getDataGridActionsColumn<Person>({
            actions: () => [{ label: "Delete", onSelect: () => {} }],
          }),
          { accessorKey: "name", header: "Name" },
        ],
        getRowId: (person) => person.id,
      });
      return () => h(DataGrid, { grid: grid as unknown as DataGridInstance });
    }),
    { attachTo: document.body },
  );
  return { wrapper };
}

describe("getDataGridActionsColumn", () => {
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

  it("adds a named menu button to each row", async () => {
    const { wrapper } = setup();
    await vi.waitFor(() =>
      expect(wrapper.find('[aria-label="Actions for row 1"]').exists()).toBe(true),
    );
    wrapper.unmount();
  });
});
