import { CalendarDate } from "@internationalized/date";
import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { MonthPicker } from ".";

const january = new CalendarDate(2026, 1, 1);
const cells = "[data-slot=month-picker-cell-trigger]";

describe("MonthPicker", () => {
  it("shows the twelve months of the year", () => {
    const wrapper = mount(MonthPicker, { props: { placeholder: january, locale: "en-US" } });
    expect(wrapper.findAll(cells)).toHaveLength(12);
    expect(wrapper.find("[data-slot=month-picker-heading]").text()).toBe("2026");
  });

  it("emits the clicked month", async () => {
    const wrapper = mount(MonthPicker, { props: { defaultPlaceholder: january } });
    await wrapper.findAll(cells)[2]!.trigger("click");
    expect(String(wrapper.emitted("update:modelValue")?.at(-1)?.[0])).toBe("2026-03-01");
  });

  it("picks a start and an end month with range", async () => {
    const wrapper = mount(MonthPicker, { props: { range: true, defaultPlaceholder: january } });
    await wrapper.findAll(cells)[1]!.trigger("click");
    // A browser hovers or focuses a cell before the click, and Reka needs that for the end.
    await wrapper.findAll(cells)[4]!.trigger("mouseenter");
    await wrapper.findAll(cells)[4]!.trigger("click");
    await flushPromises();
    const [value] = wrapper.emitted("update:modelValue")!.at(-1) as [
      { start: CalendarDate; end: CalendarDate },
    ];
    expect([value.start.month, value.end.month]).toEqual([2, 5]);
    expect(wrapper.findAll(`${cells}[data-selected]`)).toHaveLength(4);
  });

  it("shows the next year", async () => {
    const wrapper = mount(MonthPicker, {
      props: { defaultPlaceholder: january, locale: "en-US" },
    });
    await wrapper.find("[data-slot=month-picker-next]").trigger("click");
    expect(wrapper.find("[data-slot=month-picker-heading]").text()).toBe("2027");
  });
});
