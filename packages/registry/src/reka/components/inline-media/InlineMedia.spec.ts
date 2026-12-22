import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import InlineMedia from "./InlineMedia.vue";

const items = ["one", "two", "three"];
const wrappers: { unmount: () => void }[] = [];
beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(InlineMedia, {
    props: { items, ...props },
    slots: { default: ({ item }: { item: unknown }) => String(item) },
  });
  wrappers.push(wrapper);
  return wrapper;
}

const active = (wrapper: ReturnType<typeof render>) => wrapper.get("[data-state=active]").text();

async function pass(ms: number) {
  await nextTick();
  vi.advanceTimersByTime(ms);
  await nextTick();
}

describe("InlineMedia", () => {
  it("shows the slot once without items", () => {
    const wrapper = mount(InlineMedia, { slots: { default: "☕" } });
    wrappers.push(wrapper);
    expect(wrapper.findAll("[data-slot=inline-media-item]")).toHaveLength(1);
    expect(wrapper.text()).toBe("☕");
  });

  it("changes to the next item on each interval, then wraps", async () => {
    const wrapper = render({ interval: 1000 });
    expect(active(wrapper)).toBe("one");
    await pass(1000);
    expect(active(wrapper)).toBe("two");
    await pass(1000);
    await pass(1000);
    expect(active(wrapper)).toBe("one");
    expect(wrapper.emitted("update:index")).toEqual([[1], [2], [0]]);
  });

  it("follows the index prop and wraps an index past either end", async () => {
    const wrapper = render({ index: 4, interval: 0 });
    expect(active(wrapper)).toBe("two");
    await wrapper.setProps({ index: -1 });
    expect(active(wrapper)).toBe("three");
  });

  it("starts at defaultIndex", () => {
    expect(active(render({ defaultIndex: 2 }))).toBe("three");
  });

  it("does not change by itself with interval 0", async () => {
    const wrapper = render({ interval: 0 });
    await pass(10_000);
    expect(wrapper.emitted("update:index")).toBeUndefined();
  });

  it("holds the item while a mouse is over it", async () => {
    const wrapper = render({ interval: 1000 });
    await wrapper.trigger("pointerenter", { pointerType: "mouse" });
    await pass(3000);
    expect(active(wrapper)).toBe("one");
    await wrapper.trigger("pointerleave");
    await pass(1000);
    expect(active(wrapper)).toBe("two");
  });

  it("does not change by itself with disableAnimation", async () => {
    const wrapper = render({ disableAnimation: true, interval: 1000 });
    await pass(5000);
    expect(active(wrapper)).toBe("one");
    await wrapper.setProps({ index: 1 });
    expect(active(wrapper)).toBe("two");
  });

  it("does not change by itself when the user asks for reduced motion", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const wrapper = render({ interval: 1000 });
    await pass(5000);
    expect(active(wrapper)).toBe("one");
  });

  it("is hidden from screen readers without a label", () => {
    const wrapper = render();
    expect(wrapper.attributes("aria-hidden")).toBe("true");
    expect(wrapper.attributes("role")).toBeUndefined();
  });

  it("is a named image with a label", () => {
    const wrapper = render({ label: "Our studio" });
    expect(wrapper.attributes("role")).toBe("img");
    expect(wrapper.attributes("aria-label")).toBe("Our studio");
    expect(wrapper.attributes("aria-hidden")).toBeUndefined();
  });

  it("renders on the server with only the first item shown", async () => {
    const app = createSSRApp({
      render: () =>
        h(InlineMedia, { items }, { default: ({ item }: { item: unknown }) => String(item) }),
    });
    const host = document.createElement("div");
    host.innerHTML = await renderToString(app);
    const frames = [...host.querySelectorAll<HTMLElement>("[data-slot=inline-media-item]")];
    expect(frames.map((frame) => frame.style.display)).toEqual(["", "none", "none"]);
  });
});
