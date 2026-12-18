import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import {
  TimePicker,
  TimePickerClear,
  TimePickerContent,
  TimePickerHour,
  TimePickerInputGroup,
  TimePickerMinute,
  TimePickerPeriod,
  TimePickerTrigger,
} from ".";
import {
  clampTime,
  formatTime,
  getIs12Hour,
  laterTime,
  localizeSegment,
  overlapsRange,
  parseTime,
  steps,
  to12Hour,
  to24Hour,
  toRange,
  withPart,
} from "./utils";

// jsdom has no scrolling, and the lists scroll to the picked item.
Element.prototype.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function render(template: string, setup?: () => Record<string, unknown>) {
  const wrapper = mount(
    defineComponent({
      components: {
        TimePicker,
        TimePickerClear,
        TimePickerContent,
        TimePickerHour,
        TimePickerInputGroup,
        TimePickerMinute,
        TimePickerPeriod,
        TimePickerTrigger,
      },
      setup: setup ?? (() => ({})),
      template,
    }),
    { attachTo: document.body },
  );
  wrappers.push(wrapper);
  return wrapper;
}

describe("utils", () => {
  it("parses and formats times", () => {
    expect(parseTime("09:05")).toEqual({ hour: 9, minute: 5, second: 0 });
    expect(parseTime("23:59:58")).toEqual({ hour: 23, minute: 59, second: 58 });
    expect(parseTime("24:00")).toBeNull();
    expect(parseTime("")).toBeNull();
    expect(formatTime({ hour: 9, minute: 5, second: 7 }, false)).toBe("09:05");
    expect(formatTime({ hour: 9, minute: 5, second: 7 }, true)).toBe("09:05:07");
  });

  it("converts between 12-hour and 24-hour", () => {
    expect(to12Hour(0)).toEqual({ hour: 12, period: "AM" });
    expect(to12Hour(12)).toEqual({ hour: 12, period: "PM" });
    expect(to12Hour(15)).toEqual({ hour: 3, period: "PM" });
    expect(to24Hour(12, "AM")).toBe(0);
    expect(to24Hour(12, "PM")).toBe(12);
    expect(to24Hour(3, "PM")).toBe(15);
  });

  it("knows the cycle of a locale", () => {
    expect(getIs12Hour("en-US")).toBe(true);
    expect(getIs12Hour("de-DE")).toBe(false);
  });

  it("writes field text the way the locale does", () => {
    expect(localizeSegment("dayPeriod", "PM", "ar-EG")).toBe("م");
    expect(localizeSegment("dayPeriod", "PM", "en-US")).toBe("PM");
    expect(localizeSegment("hour", "09", "ar-EG")).toBe("٠٩");
    expect(localizeSegment("hour", "9", "en-US")).toBe("9");
    expect(localizeSegment("minute", "––", "ar-EG")).toBe("––");
  });

  it("builds the steps of a list", () => {
    expect(steps(60, 15)).toEqual([0, 15, 30, 45]);
    expect(steps(24, 1)).toHaveLength(24);
  });

  it("checks and clamps a range", () => {
    expect(overlapsRange(0, 3599, "09:00", "17:00")).toBe(false);
    expect(overlapsRange(9 * 3600, 9 * 3600 + 59, "09:00", "17:00")).toBe(true);
    expect(clampTime({ hour: 8, minute: 0, second: 0 }, "09:00", "17:00")).toEqual({
      hour: 9,
      minute: 0,
      second: 0,
    });
  });

  it("keeps a time without seconds inside the bounds", () => {
    const options = { hourCycle: 24 as const, showSeconds: false, min: "10:30:45" };
    expect(withPart({ hour: 10, minute: 31, second: 0 }, "minute", 30, options)).toBe("10:31");
  });

  it("changes one part of a time", () => {
    const options = { hourCycle: 12 as const, showSeconds: false };
    expect(withPart(null, "hour", 3, options)).toBe("03:00");
    expect(withPart({ hour: 15, minute: 10, second: 0 }, "hour", 4, options)).toBe("16:10");
    expect(withPart({ hour: 9, minute: 10, second: 0 }, "period", "PM", options)).toBe("21:10");
    expect(withPart({ hour: 9, minute: 10, second: 0 }, "minute", 45, options)).toBe("09:45");
    expect(
      withPart({ hour: 10, minute: 0, second: 0 }, "minute", 0, { ...options, min: "10:30" }),
    ).toBe("10:30");
  });
});

describe("TimePicker", () => {
  it("shows the value in the field parts", () => {
    const wrapper = render(
      `<TimePicker default-value="14:30" locale="en-US"><TimePickerInputGroup /></TimePicker>`,
    );
    const parts = wrapper.findAll("[data-reka-time-field-segment]").map((el) => el.text());
    expect(parts).toContain("2");
    expect(parts).toContain("30");
    expect(parts).toContain("PM");
  });

  it("uses a 24-hour field for a 24-hour locale", () => {
    const wrapper = render(
      `<TimePicker default-value="14:30" locale="de-DE"><TimePickerInputGroup /></TimePicker>`,
    );
    const parts = wrapper.findAll("[data-reka-time-field-segment]").map((el) => el.text());
    expect(parts).toContain("14");
    expect(parts).not.toContain("PM");
  });

  it("adds a hidden input for forms", () => {
    const wrapper = render(
      `<TimePicker default-value="09:15" name="time"><TimePickerInputGroup /></TimePicker>`,
    );
    const input = wrapper.get("input[name=time]");
    expect((input.element as HTMLInputElement).value).toBe("09:15:00");
  });

  it("opens the list from the trigger", async () => {
    const wrapper = render(
      `<TimePicker default-value="09:15" :hour-cycle="12">
        <TimePickerInputGroup><TimePickerTrigger /></TimePickerInputGroup>
        <TimePickerContent><TimePickerHour /><TimePickerMinute /><TimePickerPeriod /></TimePickerContent>
      </TimePicker>`,
    );
    await wrapper.get("[data-slot=time-picker-trigger]").trigger("click");
    // The popover mounts its content a tick after it opens.
    await flushPromises();
    expect(document.querySelector("[data-slot=time-picker-content]")).not.toBeNull();
    // Each column has its own `data-slot`, such as `time-picker-hour`. The list inside is shared.
    expect(document.querySelectorAll("[data-slot=time-picker-column-list]")).toHaveLength(3);
  });

  it("hides the period in a 24-hour cycle", async () => {
    const wrapper = render(
      `<TimePicker default-value="09:15" :hour-cycle="24" default-open>
        <TimePickerInputGroup><TimePickerTrigger /></TimePickerInputGroup>
        <TimePickerContent><TimePickerHour /><TimePickerMinute /><TimePickerPeriod /></TimePickerContent>
      </TimePicker>`,
    );
    await wrapper.vm.$nextTick();
    expect(document.querySelectorAll("[data-slot=time-picker-column-list]")).toHaveLength(2);
  });

  it("picks a value from the list and updates v-model", async () => {
    const value = ref("09:15");
    const wrapper = render(
      `<TimePicker v-model="value" :hour-cycle="24" default-open>
        <TimePickerInputGroup><TimePickerTrigger /></TimePickerInputGroup>
        <TimePickerContent><TimePickerHour /><TimePickerMinute /></TimePickerContent>
      </TimePicker>`,
      () => ({ value }),
    );
    await wrapper.vm.$nextTick();
    const items = [
      ...document.querySelectorAll<HTMLElement>("[data-slot=time-picker-hour] [role=option]"),
    ];
    items.find((item) => item.textContent?.trim() === "17")?.click();
    await wrapper.vm.$nextTick();
    expect(value.value).toBe("17:15");
  });

  it("keeps the time when the picked item is clicked again", async () => {
    const value = ref("09:15");
    render(
      `<TimePicker v-model="value" :hour-cycle="24" default-open>
        <TimePickerInputGroup />
        <TimePickerContent><TimePickerHour /></TimePickerContent>
      </TimePicker>`,
      () => ({ value }),
    );
    await flushPromises();
    document.querySelector<HTMLElement>("[role=option][data-state=checked]")?.click();
    await flushPromises();
    expect(value.value).toBe("09:15");
  });

  it("moves focus to the field when the time is cleared", async () => {
    const wrapper = render(
      `<TimePicker default-value="09:15"><TimePickerInputGroup><TimePickerClear /></TimePickerInputGroup></TimePicker>`,
    );
    await wrapper.get("[data-slot=time-picker-clear]").trigger("click");
    expect(document.activeElement?.getAttribute("data-slot")).toBe("time-picker-segment");
  });

  it("disables list items outside min and max", async () => {
    const wrapper = render(
      `<TimePicker default-value="10:00" :hour-cycle="24" min="09:00" max="17:00" default-open>
        <TimePickerInputGroup><TimePickerTrigger /></TimePickerInputGroup>
        <TimePickerContent><TimePickerHour /></TimePickerContent>
      </TimePicker>`,
    );
    await wrapper.vm.$nextTick();
    const label = (hour: string) =>
      [...document.querySelectorAll<HTMLElement>("[role=option]")].find(
        (item) => item.textContent?.trim() === hour,
      );
    expect(label("08")?.hasAttribute("data-disabled")).toBe(true);
    expect(label("12")?.hasAttribute("data-disabled")).toBe(false);
    expect(label("18")?.hasAttribute("data-disabled")).toBe(true);
  });

  it("does not open when disabled", async () => {
    const wrapper = render(
      `<TimePicker disabled><TimePickerInputGroup><TimePickerTrigger /></TimePickerInputGroup><TimePickerContent><TimePickerHour /></TimePickerContent></TimePicker>`,
    );
    await wrapper.get("[data-slot=time-picker-trigger]").trigger("click");
    expect(document.querySelector("[data-slot=time-picker-content]")).toBeNull();
  });

  // Opens the list, changes the value, and returns the content and how the list scrolled.
  async function changeOpenList(attributes: string, typing = false) {
    const scroll = vi.spyOn(Element.prototype, "scrollTo");
    const value = ref("09:15");
    const wrapper = render(
      `<TimePicker v-model="value" :hour-cycle="24" default-open ${attributes}>
        <TimePickerInputGroup><TimePickerClear /></TimePickerInputGroup>
        <TimePickerContent><TimePickerHour /></TimePickerContent>
      </TimePicker>`,
      () => ({ value }),
    );
    await flushPromises();
    if (typing) {
      wrapper.get<HTMLElement>("[data-slot=time-picker-segment]").element.focus();
      await flushPromises();
    }
    scroll.mockClear();
    value.value = "17:15";
    await flushPromises();
    return {
      wrapper,
      content: document.querySelector("[data-slot=time-picker-content]")!,
      scroll: scroll.mock.calls.at(-1)?.[0],
    };
  }

  it("glides to a picked time, and jumps while the user types", async () => {
    const picked = await changeOpenList("open-on-focus");
    expect(picked.scroll).toMatchObject({ behavior: "smooth" });
    picked.wrapper.unmount();
    wrappers.length = 0;
    const typed = await changeOpenList("open-on-focus", true);
    expect(typed.scroll).toMatchObject({ behavior: "auto" });
  });

  it("turns all motion off with disableAnimation", async () => {
    const { wrapper, content, scroll } = await changeOpenList("disable-animation");
    expect(content.classList).toContain("animate-none!");
    expect(wrapper.get("transition-stub").attributes("css")).toBe("false");
    expect(scroll).toMatchObject({ behavior: "auto" });
  });

  it("follows reduced motion when disableAnimation is false", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const { content, scroll } = await changeOpenList("");
    expect(content.classList).toContain("motion-reduce:[--tw-enter-scale:1]!");
    expect(scroll).toMatchObject({ behavior: "auto" });
  });
});

describe("TimePicker with range", () => {
  it("reads both ends and picks the later limit", () => {
    expect(toRange({ start: "09:00", end: "" }, true)).toEqual({ start: "09:00", end: "" });
    expect(toRange("09:00", true)).toEqual({ start: "", end: "" });
    expect(toRange("09:00", false)).toEqual({ start: "09:00", end: "" });
    expect(laterTime("09:00", "10:00")).toBe("10:00");
    expect(laterTime(undefined, "")).toBeUndefined();
  });

  const range = `<TimePicker v-model="value" range :hour-cycle="24" name="hours" default-open>
    <TimePickerInputGroup><TimePickerClear /></TimePickerInputGroup>
    <TimePickerContent><TimePickerHour /><TimePickerHour type="end" /></TimePickerContent>
  </TimePicker>`;

  it("shows both ends and submits them", async () => {
    const value = ref({ start: "09:00", end: "17:30" });
    const wrapper = render(range, () => ({ value }));
    await flushPromises();
    const text = (type: string) => wrapper.get(`[role=group][data-type=${type}]`).text();
    expect(text("start")).toContain("09");
    expect(text("end")).toContain("17");
    const input = wrapper.get("input[name=hours]").element as HTMLInputElement;
    expect(input.value).toBe("09:00:00 - 17:30:00");
  });

  it("sets one end from its list, and stops the end at the start", async () => {
    const value = ref({ start: "09:00", end: "17:30" });
    render(range, () => ({ value }));
    await flushPromises();
    const options = [
      ...document.querySelectorAll<HTMLElement>(
        "[data-slot=time-picker-hour][data-type=end] [role=option]",
      ),
    ];
    const option = (hour: string) => options.find((item) => item.textContent?.trim() === hour);
    expect(option("08")?.hasAttribute("data-disabled")).toBe(true);
    option("20")?.click();
    await flushPromises();
    expect(value.value).toEqual({ start: "09:00", end: "20:30" });
  });

  it("clears both ends", async () => {
    const value = ref({ start: "09:00", end: "17:30" });
    const wrapper = render(range, () => ({ value }));
    await wrapper.get("[data-slot=time-picker-clear]").trigger("click");
    expect(value.value).toEqual({ start: "", end: "" });
  });
});
