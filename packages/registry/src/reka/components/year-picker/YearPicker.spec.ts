import { CalendarDate } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";

import { YearPicker } from ".";

const year = (value: number) => new CalendarDate(value, 1, 1);
const cell = '[data-slot="year-picker-cell-trigger"]';

const open = (props: Record<string, unknown> = {}) =>
  mount(YearPicker, { props: { defaultPlaceholder: year(2024), locale: "en-US", ...props } });

const find = (wrapper: ReturnType<typeof open>, value: number) =>
  wrapper.findAll(cell).find((item) => item.text() === String(value))!;

describe("YearPicker", () => {
  it("shows a page of years and moves to the next page", async () => {
    const wrapper = open({ yearsPerPage: 8 });
    expect(wrapper.findAll(cell)).toHaveLength(8);
    const first = wrapper.get(cell).text();
    await wrapper.get('[data-slot="year-picker-next"]').trigger("click");
    await nextTick();
    expect(Number(wrapper.get(cell).text())).toBe(Number(first) + 8);
  });

  it("selects one year", async () => {
    const wrapper = open();
    await find(wrapper, 2025).trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([year(2025)]);
    expect(find(wrapper, 2025).attributes("data-selected")).toBeDefined();
  });

  it("selects a range", async () => {
    const wrapper = open({ range: true });
    await find(wrapper, 2025).trigger("click");
    // A browser hovers or focuses a cell before the click, and Reka needs that for the end.
    await find(wrapper, 2027).trigger("mouseenter");
    await find(wrapper, 2027).trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      { start: year(2025), end: year(2027) },
    ]);
    expect(find(wrapper, 2025).attributes("data-selection-start")).toBeDefined();
    expect(find(wrapper, 2026).attributes("data-selected")).toBeDefined();
    expect(find(wrapper, 2027).attributes("data-selection-end")).toBeDefined();
  });

  it("blocks years outside the limits", async () => {
    const wrapper = open({ minValue: year(2024) });
    await find(wrapper, 2023)?.trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
  });
});
