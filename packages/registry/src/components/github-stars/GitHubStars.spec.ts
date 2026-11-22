import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { ref } from "vue";

import GitHubStars from "./GitHubStars.vue";
import GitHubStarsNumber from "./GitHubStarsNumber.vue";

vi.mock("motion-v", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion-v")>();
  const passThrough = (initial: number) => {
    let value = initial;
    const changeHandlers = new Set<(v: number) => void>();

    const emit = (next: number) => {
      value = next;
      changeHandlers.forEach((cb) => cb(value));
    };

    return {
      get: () => value,
      getPrevious: () => value,
      set: emit,
      jump: emit,
      on: (event: string, cb: (v: number) => void) => {
        if (event === "change") {
          changeHandlers.add(cb);
          cb(value);
        }
        return () => changeHandlers.delete(cb);
      },
      stop: () => {},
    };
  };

  return {
    ...actual,
    motion: { div: "div", span: "span" },
    AnimatePresence: { template: "<slot />" },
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

describe("GitHubStars", () => {
  it("renders a sliding number for the target star count", () => {
    const wrapper = mount(GitHubStars, {
      props: { value: 1200 },
      slots: { default: GitHubStarsNumber },
    });
    expect(wrapper.find('[data-slot="sliding-number"]').exists()).toBe(true);
  });

  it("formats thousands with k suffix via numberFormatters.stars", async () => {
    const { numberFormatters } = await import("../sliding-number");
    expect(numberFormatters.stars(3200)).toBe("3.2k");
  });

  it("shows compact label after count-up completes", async () => {
    const { numberFormatters } = await import("../sliding-number");

    vi.useFakeTimers();

    const wrapper = mount(GitHubStars, {
      props: { value: 50_000, formatter: numberFormatters.compact },
      slots: { default: GitHubStarsNumber },
    });

    await vi.runAllTimersAsync();
    await flushPromises();
    vi.useRealTimers();
    expect(wrapper.find('[data-slot="github-stars-number-formatted"]').text()).toBe("50k");
  });
});
