import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";

import { DataGrid, matchesFilter, popupMotion, useDataGrid } from ".";
import type { DataGridInstance } from ".";
import { parseTsv, toTsv } from "./clipboard";

type Person = { id: string; name: string; age: number };

function setup(options: { readOnly?: boolean } = {}) {
  const data = ref<Person[]>([
    { id: "a", name: "Ada", age: 36 },
    { id: "b", name: "Alan", age: 41 },
  ]);
  let grid!: DataGridInstance<Person>;
  const wrapper = mount(
    defineComponent(() => {
      grid = useDataGrid({
        data,
        ...options,
        columns: [
          { accessorKey: "name", header: "Name" },
          { accessorKey: "age", header: "Age", meta: { variant: "number" } },
        ],
        getRowId: (person) => person.id,
        createRow: () => ({ id: "c", name: "", age: 0 }),
      });
      return () => h(DataGrid, { grid: grid as unknown as DataGridInstance, height: 300 });
    }),
    { attachTo: document.body },
  );
  return { data, grid, wrapper, viewport: wrapper.find('[role="grid"]') };
}

describe("DataGrid", () => {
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

  it("is a named grid with one tab stop for the cells", () => {
    const { viewport, wrapper } = setup();
    expect(viewport.attributes("aria-label")).toBe("Data grid");
    expect(viewport.attributes("tabindex")).toBe("0");
    wrapper.unmount();
  });

  it("moves the active cell with the arrow keys", async () => {
    const { grid, viewport, wrapper } = setup();
    grid.focusCell({ rowId: "a", columnId: "name" });
    await viewport.trigger("keydown", { key: "ArrowDown" });
    await viewport.trigger("keydown", { key: "ArrowRight" });
    expect(grid.table.getFocusedCell()).toMatchObject({ row: { id: "b" }, column: { id: "age" } });
    wrapper.unmount();
  });

  it("writes an edit to your rows, and undoes it", async () => {
    const { data, grid, wrapper } = setup();
    grid.editCell({ rowId: "a", columnId: "name", value: "Grace" });
    await nextTick();
    expect(data.value[0]?.name).toBe("Grace");
    grid.undo();
    expect(data.value[0]?.name).toBe("Ada");
    wrapper.unmount();
  });

  it("pastes rows from a spreadsheet and skips text that does not fit", async () => {
    const { data, grid, wrapper } = setup();
    grid.focusCell({ rowId: "a", columnId: "name" });
    grid.pasteText("Grace\t85\nMary\tunknown");
    await nextTick();
    expect(data.value).toEqual([
      { id: "a", name: "Grace", age: 85 },
      { id: "b", name: "Mary", age: 41 },
    ]);
    wrapper.unmount();
  });

  it("does not edit when it is read only", () => {
    const { grid, wrapper } = setup({ readOnly: true });
    grid.startEditing({ rowId: "a", columnId: "name" });
    expect(grid.editing).toBeNull();
    wrapper.unmount();
  });
});

describe("popupMotion", () => {
  it("has no motion with disableAnimation", () => {
    expect(popupMotion(true)).toBe("animate-none!");
  });

  it("only fades for users who ask for reduced motion", () => {
    expect(popupMotion()).not.toContain("animate-none");
    expect(popupMotion()).toContain("motion-reduce:[--tw-enter-scale:1]!");
  });
});

describe("clipboard", () => {
  it("reads back cells with tabs, quotes and new lines", () => {
    const cells = [
      ["a\tb", 'say "hi"'],
      ["line 1\nline 2", ""],
    ];
    expect(parseTsv(toTsv(cells))).toEqual(cells);
  });
});

describe("matchesFilter", () => {
  it("compares numbers, days and lists", () => {
    expect(matchesFilter(10, { operator: "isBetween", value: 5, endValue: 10 })).toBe(true);
    expect(matchesFilter("2026-02-01", { operator: "lessThan", value: "2026-01-31" })).toBe(false);
    expect(matchesFilter(["a", "b"], { operator: "isAnyOf", value: ["b"] })).toBe(true);
  });

  it("lets every row pass until the filter has a value", () => {
    expect(matchesFilter("Ada", { operator: "contains" })).toBe(true);
  });
});
