import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";

import { DataGridKeyboardShortcuts } from ".";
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
      return () => h(DataGridKeyboardShortcuts, { grid });
    }),
    { attachTo: document.body },
  );
  return { wrapper };
}

describe("DataGridKeyboardShortcuts", () => {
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

  it("opens with Ctrl + / and hides keys of features that are off", async () => {
    const { wrapper } = setup();
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "/", ctrlKey: true }));
    await nextTick();
    await nextTick();
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog?.textContent).toContain("Move one cell");
    expect(dialog?.textContent).not.toContain("Insert a row below");
    wrapper.unmount();
  });
});
