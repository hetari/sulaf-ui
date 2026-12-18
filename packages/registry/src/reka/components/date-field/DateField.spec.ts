import { CalendarDate } from "@internationalized/date";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";

import { DateField } from ".";

const march = new CalendarDate(2026, 3, 12);
const parts = '[data-reka-date-field-segment]:not([data-reka-date-field-segment="literal"])';

describe("DateField", () => {
  it("shows one date in three parts", () => {
    const wrapper = mount(DateField, { props: { locale: "en-US", defaultValue: march } });
    expect(wrapper.findAll(parts).map((part) => part.text())).toEqual(["3", "12", "2026"]);
    expect(wrapper.attributes("data-range")).toBeUndefined();
  });

  it("names the start and the end of a range", () => {
    const wrapper = mount(DateField, { props: { range: true, locale: "en-US" } });
    expect(wrapper.get('[data-slot="date-field-start"]').attributes("aria-label")).toBe(
      "Start date",
    );
    expect(wrapper.get('[data-slot="date-field-end"]').attributes("aria-label")).toBe("End date");
    expect(wrapper.findAll(parts)).toHaveLength(6);
  });

  it("emits the new date", async () => {
    const wrapper = mount(DateField, { props: { locale: "en-US", defaultValue: march } });
    await wrapper
      .get('[data-reka-date-field-segment="day"]')
      .trigger("keydown", { key: "ArrowUp" });
    expect(String(wrapper.emitted("update:modelValue")?.at(-1)?.[0])).toBe("2026-03-13");
  });

  it("keeps the typed value when the locale changes", async () => {
    const wrapper = mount(DateField, { props: { locale: "en-US", defaultValue: march } });
    await wrapper
      .get('[data-reka-date-field-segment="day"]')
      .trigger("keydown", { key: "ArrowUp" });
    await wrapper.setProps({ locale: "de-DE" });
    await nextTick();
    expect(wrapper.findAll(parts)[0]!.text()).toBe("13");
  });

  it("submits the value with the form name", () => {
    const wrapper = mount(DateField, { props: { name: "arrival", defaultValue: march } });
    const input = wrapper.get<HTMLInputElement>('input[name="arrival"]');
    expect(input.element.value).toBe("2026-03-12");
  });

  it("marks a date outside the limits", () => {
    const wrapper = mount(DateField, {
      props: { defaultValue: march, minValue: new CalendarDate(2026, 4, 1) },
    });
    expect(wrapper.attributes("data-invalid")).toBeDefined();
  });

  it("passes attributes to the field", () => {
    const wrapper = mount(DateField, { attrs: { "aria-labelledby": "label" } });
    expect(wrapper.attributes("aria-labelledby")).toBe("label");
  });
});
