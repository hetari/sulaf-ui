import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

import SlidingNumber from "./SlidingNumber.vue";

vi.mock("motion-v", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion-v")>();
  const passThrough = (value: number) => ({
    get: () => value,
    getPrevious: () => value,
    set: (next: number) => {
      value = next;
    },
    jump: (next: number) => {
      value = next;
    },
    on: (_event: string, cb: (v: number) => void) => {
      cb(value);
      return () => {};
    },
    stop: () => {},
  });

  return {
    ...actual,
    motion: { span: "span" },
    animate: (mv: { jump: (n: number) => void }, target: number) => {
      mv.jump(target);
      return { stop: () => {} };
    },
    useMotionValue: (initial: number) => passThrough(initial),
    useSpring: (initial: number) => passThrough(initial),
    useTransform: (_position: unknown, fn: (v: number) => string) => ({
      get: () => fn(0),
    }),
    useReducedMotion: () => ref(false),
  };
});

describe("SlidingNumber", () => {
  it("renders the sliding number root", () => {
    const wrapper = mount(SlidingNumber, {
      props: { number: 42, fromNumber: 0, padStart: true },
    });
    expect(wrapper.find('[data-slot="sliding-number"]').exists()).toBe(true);
  });

  it("uses a custom formatter for the accessible label", () => {
    const wrapper = mount(SlidingNumber, {
      props: {
        number: 5000,
        fromNumber: 0,
        padStart: true,
        formatter: (value: number) => `~${value}`,
      },
    });
    expect(wrapper.find(".sr-only").text()).toBe("~5000");
  });

  it("does not render thousand separators when omitted", () => {
    const wrapper = mount(SlidingNumber, {
      props: { number: 5000, fromNumber: 0, padStart: true },
    });
    expect(wrapper.text()).not.toContain(",");
  });
});
