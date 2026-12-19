import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h } from "vue";

import { Timer, TimerButton, TimerDisplay } from ".";
import type { TimerProps } from ".";

const render = (props: TimerProps) =>
  mount(Timer, {
    props,
    slots: {
      default: () => [
        h(TimerDisplay),
        h(TimerButton, { action: "start" }),
        h(TimerButton, { action: "pause" }),
        h(TimerButton, { action: "reset" }),
      ],
    },
  });

const time = (wrapper: ReturnType<typeof render>) =>
  wrapper.find("[role=timer]").element.textContent?.split(" ").join("");

describe("Timer", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("counts up, pauses and resets", async () => {
    const wrapper = render({ units: ["minutes", "seconds"] });
    await wrapper.find("[data-slot=timer-start]").trigger("click");
    await vi.advanceTimersByTimeAsync(2000);
    await wrapper.find("[data-slot=timer-pause]").trigger("click");
    await vi.advanceTimersByTimeAsync(2000);
    expect(time(wrapper)).toBe("00:02");
    await wrapper.find("[data-slot=timer-reset]").trigger("click");
    expect(time(wrapper)).toBe("00:00");
  });

  it("gives the largest unit the rest of the time", () => {
    const wrapper = render({ duration: 5_400_000, units: ["minutes", "seconds"] });
    expect(time(wrapper)).toBe("90:00");
  });

  it("emits complete once at zero", async () => {
    const wrapper = render({ duration: 1000, autoStart: true, units: ["seconds"] });
    await vi.advanceTimersByTimeAsync(3000);
    expect(time(wrapper)).toBe("00");
    expect(wrapper.emitted("complete")).toHaveLength(1);
  });

  it("counts down to a date", async () => {
    const wrapper = render({ until: Date.now() + 90_000_000, units: ["days", "hours"] });
    await vi.advanceTimersByTimeAsync(20);
    expect(time(wrapper)).toBe("01:01");
  });

  it("says Resume only while paused", async () => {
    const wrapper = render({});
    const start = wrapper.find("[data-slot=timer-start]");
    await start.trigger("click");
    await vi.advanceTimersByTimeAsync(2000);
    expect(start.text()).toBe("Start");
    await wrapper.find("[data-slot=timer-pause]").trigger("click");
    expect(start.text()).toBe("Resume");
  });

  it("does not emit complete when a new duration is shorter than the time counted", async () => {
    const wrapper = render({ duration: 10_000, autoStart: true });
    await vi.advanceTimersByTimeAsync(5000);
    await wrapper.setProps({ duration: 2000 });
    expect(wrapper.emitted("complete")).toBeUndefined();
  });

  it("does not run with a duration of zero", async () => {
    const wrapper = render({ duration: 0 });
    await wrapper.find("[data-slot=timer-start]").trigger("click");
    expect(wrapper.find("[data-slot=timer]").attributes("data-state")).toBe("completed");
  });
});
