import NumberFlow from "@number-flow/vue";
import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, ref } from "vue";

import GitHubStars from "./GitHubStars.vue";
import GitHubStarsIcon from "./GitHubStarsIcon.vue";
import GitHubStarsNumber from "./GitHubStarsNumber.vue";
import GitHubStarsParticles from "./GitHubStarsParticles.vue";

vi.mock("motion-v", async (importOriginal) => ({
  ...(await importOriginal<typeof import("motion-v")>()),
  // Keeps `transition` readable in tests.
  motion: {
    div: defineComponent({
      name: "MotionStub",
      props: { transition: Object },
      setup: () => () => h("div"),
    }),
  },
  useReducedMotion: () => ref(false),
}));

describe("GitHubStars", () => {
  it("counts from 0 to the star count in NumberFlow", async () => {
    const wrapper = mount(GitHubStars, {
      props: { value: 3200 },
      slots: { default: GitHubStarsNumber },
    });
    const number = wrapper.findComponent(NumberFlow);
    expect(number.props("value")).toBe(0);
    await flushPromises();
    expect(number.props("value")).toBe(3200);
    expect(number.props("format")).toEqual({ notation: "compact", maximumFractionDigits: 1 });
  });

  it("passes NumberFlow props and events through", async () => {
    const onAnimationsfinish = vi.fn();
    const transformTiming = { duration: 500 };
    const wrapper = mount(GitHubStars, {
      props: { value: 5 },
      slots: {
        default: () =>
          h(GitHubStarsNumber, {
            prefix: "~",
            suffix: "+",
            trend: -1,
            animated: false,
            respectMotionPreference: false,
            transformTiming,
            onAnimationsfinish,
          }),
      },
    });
    const number = wrapper.findComponent(NumberFlow);
    expect(number.props()).toMatchObject({
      prefix: "~",
      suffix: "+",
      trend: -1,
      animated: false,
      respectMotionPreference: false,
      transformTiming,
    });
    number.vm.$emit("animationsfinish");
    expect(onAnimationsfinish).toHaveBeenCalledOnce();
  });

  it("drives fill and particles without GitHubStarsNumber", async () => {
    const wrapper = mount(GitHubStars, {
      props: { value: 50 },
      slots: {
        default: () =>
          h(
            GitHubStarsParticles,
            { class: "text-yellow-500" },
            { default: () => h(GitHubStarsIcon) },
          ),
      },
    });

    await vi.waitFor(
      () => expect(wrapper.findAll("[aria-hidden='true'].rounded-full")).toHaveLength(6),
      {
        timeout: 3000,
      },
    );
  });

  it("does not fetch again when an unrelated prop changes", async () => {
    vi.useFakeTimers();
    const fetch = vi.fn(async () => Response.json({ stargazers_count: 5 }));
    vi.stubGlobal("fetch", fetch);
    const wrapper = mount(GitHubStars, {
      props: { username: "a", repo: "b" },
    });
    await vi.advanceTimersByTimeAsync(500);
    await wrapper.setProps({ asChild: false, value: undefined });
    await vi.advanceTimersByTimeAsync(500);
    expect(fetch).toHaveBeenCalledTimes(1);
    await wrapper.setProps({ repo: "c" });
    await vi.advanceTimersByTimeAsync(500);
    expect(fetch).toHaveBeenCalledTimes(2);
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("renders its only child as the root with asChild", () => {
    const wrapper = mount(GitHubStars, {
      props: { value: 1, asChild: true },
      slots: { default: () => h("a", { href: "#" }, "stars") },
    });
    expect(wrapper.element.tagName).toBe("A");
  });

  it("passes attributes to the icon root and color to the filled star", () => {
    const wrapper = mount(GitHubStars, {
      props: { value: 5 },
      slots: {
        default: () => h(GitHubStarsIcon, { class: "size-6", title: "Star", color: "red" }),
      },
    });
    const icon = wrapper.find('[title="Star"]');
    expect(icon.classes()).toContain("size-6");
    expect(icon.classes()).not.toContain("size-[18px]");
    expect(icon.findAll("svg")[1]?.attributes("style")).toContain("color: red");
  });

  it("keeps the star full while the count goes down", async () => {
    const wrapper = mount(GitHubStars, {
      props: { value: 20 },
      slots: { default: () => h(GitHubStarsIcon) },
    });
    const style = () => wrapper.findAll("svg")[1]?.attributes("style");
    await vi.waitFor(() => expect(style()).toContain("inset(0%"), { timeout: 3000 });
    await wrapper.setProps({ value: 5 });
    expect(style()).toContain("inset(0%");
  });
});

describe("GitHubStars delay and particle color", () => {
  it("waits `delay` seconds before counting a fixed value", async () => {
    vi.useFakeTimers();
    const wrapper = mount(GitHubStars, {
      props: { value: 7, delay: 10 },
      slots: { default: GitHubStarsNumber },
    });
    const value = () => wrapper.findComponent(NumberFlow).props("value");
    await vi.advanceTimersByTimeAsync(9999);
    expect(value()).toBe(0);
    await vi.advanceTimersByTimeAsync(1);
    expect(value()).toBe(7);
    vi.useRealTimers();
  });

  it.each([
    [undefined, "red"],
    ["blue", "blue"],
  ])("particle color %s renders %s next to a red star", async (color, expected) => {
    const wrapper = mount(GitHubStars, {
      props: { value: 5 },
      slots: {
        default: () =>
          h(GitHubStarsParticles, { particlesColor: color }, () =>
            h(GitHubStarsIcon, { color: "red" }),
          ),
      },
    });
    await vi.waitFor(
      () =>
        expect(wrapper.find(".rounded-full").attributes("style")).toContain(
          `background-color: ${expected}`,
        ),
      { timeout: 3000 },
    );
  });
});

describe("GitHubStarsParticles order", () => {
  it.each([
    ["first", [0, 0.1, 0.2]],
    ["last", [0.2, 0.1, 0]],
  ] as const)("order %s sets the queue", async (order, delays) => {
    const wrapper = mount(GitHubStars, {
      props: { value: 5 },
      slots: {
        default: () =>
          h(GitHubStarsParticles, {
            particlesOrder: order,
            particlesCount: 3,
            particlesHoldDelay: 0.1,
          }),
      },
    });
    const queue = () =>
      wrapper.findAllComponents({ name: "MotionStub" }).map((dot) => dot.props("transition").delay);
    await vi.waitFor(() => expect(queue()).toEqual(delays), { timeout: 3000 });
  });
});

describe("GitHubStarsParticles particlesInherit", () => {
  it("takes color, size, delay and duration from the star", async () => {
    const wrapper = mount(GitHubStars, {
      props: { value: 5 },
      slots: {
        default: () =>
          h(
            GitHubStarsParticles,
            { particlesInherit: true, particlesColor: "blue", particlesSize: 1 },
            () => h(GitHubStarsIcon, { color: "red", size: 36, delay: 0.1, duration: 0.2 }),
          ),
      },
    });

    const dot = () => wrapper.findComponent({ name: "MotionStub" });
    await vi.waitFor(() => expect(dot().exists()).toBe(true), { timeout: 3000 });
    expect(wrapper.find(".rounded-full").attributes("style")).toContain("background-color: red");
    expect(wrapper.find(".rounded-full").attributes("style")).toContain("width: 8px");
    expect(dot().props("transition")).toMatchObject({ duration: 0.2 });
  });
});
