import { CalendarDate } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { MiniCalendar } from ".";

const start = new CalendarDate(2026, 12, 19);
const days = "[data-slot=mini-calendar-day]";

describe("MiniCalendar", () => {
  it("shows the days from the start date", () => {
    const wrapper = mount(MiniCalendar, { props: { defaultStartDate: start, locale: "en-US" } });
    expect(wrapper.findAll(days)).toHaveLength(7);
    expect(wrapper.find(days).text()).toBe("Dec19Saturday, December 19, 2026");
  });

  it("emits the clicked day", async () => {
    const wrapper = mount(MiniCalendar, { props: { defaultStartDate: start } });
    await wrapper.findAll(days)[1]!.trigger("click");
    expect(String(wrapper.emitted("update:modelValue")?.at(-1)?.[0])).toBe("2026-12-20");
  });

  it("pages and stops at the limits", async () => {
    const wrapper = mount(MiniCalendar, {
      props: { defaultStartDate: start, maxValue: new CalendarDate(2026, 12, 28) },
    });
    const next = wrapper.find("[data-slot=mini-calendar-next]");
    await next.trigger("click");
    expect(String(wrapper.emitted("update:startDate")?.at(-1)?.[0])).toBe("2026-12-22");
    expect(next.attributes("aria-disabled")).toBe("true");
  });

  it("keeps the day pressed on a second click", async () => {
    const wrapper = mount(MiniCalendar, { props: { defaultStartDate: start } });
    const day = wrapper.find(days);
    await day.trigger("click");
    await day.trigger("click");
    expect(day.attributes("data-state")).toBe("on");
  });

  it("ends the first page on the last pickable day", () => {
    const wrapper = mount(MiniCalendar, {
      props: { defaultStartDate: start, maxValue: new CalendarDate(2026, 12, 21), locale: "en-US" },
    });
    expect(wrapper.find(days).text()).toBe("Dec15Tuesday, December 15, 2026");
  });

  it("stays on the page when the same day is passed again", async () => {
    const wrapper = mount(MiniCalendar, { props: { modelValue: start } });
    await wrapper.find("[data-slot=mini-calendar-next]").trigger("click");
    await wrapper.setProps({ modelValue: new CalendarDate(2026, 12, 19) });
    expect(wrapper.emitted("update:startDate")).toHaveLength(1);
  });
});
