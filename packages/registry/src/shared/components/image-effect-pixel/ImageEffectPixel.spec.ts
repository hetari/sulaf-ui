import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import ImageEffectPixel from "./ImageEffectPixel.vue";

let intersect: (ratio: number) => void = () => {};
const wrappers: { unmount: () => void }[] = [];

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: unknown[]) => void) {
        intersect = (ratio) => callback([{ intersectionRatio: ratio, isIntersecting: ratio > 0 }]);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(ImageEffectPixel, {
    props: { src: "/photo.jpg", alt: "Mountains", steps: 4, duration: 400, ...props },
  });
  wrappers.push(wrapper);
  return wrapper;
}

async function enter(wrapper: ReturnType<typeof render>, ratio = 1) {
  // As in a browser, the picture loads after the first watchers ran.
  await nextTick();
  await wrapper.get("img").trigger("load");
  intersect(ratio);
  await nextTick();
}

describe("ImageEffectPixel", () => {
  it("passes the picture attributes to the img", () => {
    const wrapper = render({ loading: "lazy" });
    const img = wrapper.get("img");
    expect(img.attributes("alt")).toBe("Mountains");
    expect(img.attributes("loading")).toBe("lazy");
    expect(wrapper.attributes("loading")).toBeUndefined();
  });

  it("sharpens in steps once it is on screen, and says so once", async () => {
    const wrapper = render();
    await enter(wrapper);
    vi.advanceTimersByTime(300);
    await nextTick();
    expect(wrapper.attributes("data-state")).toBe("pixelated");

    vi.advanceTimersByTime(400);
    await nextTick();
    expect(wrapper.attributes("data-state")).toBe("sharp");
    expect(wrapper.find("canvas").exists()).toBe(false);
    expect(wrapper.emitted("complete")).toHaveLength(1);
  });

  it("waits until enough of the picture shows", async () => {
    const wrapper = render({ threshold: 0.5 });
    await enter(wrapper, 0.2);
    vi.advanceTimersByTime(1000);
    await nextTick();
    expect(wrapper.attributes("data-state")).toBe("pixelated");
  });

  it("plays again after it left the screen only with once off", async () => {
    for (const once of [true, false]) {
      const wrapper = render({ once });
      await enter(wrapper);
      vi.advanceTimersByTime(400);
      intersect(0);
      await nextTick();
      expect(wrapper.attributes("data-state")).toBe(once ? "sharp" : "pixelated");
    }
  });

  it("is sharp at once with disableAnimation", () => {
    const wrapper = render({ disableAnimation: true });
    expect(wrapper.attributes("data-state")).toBe("sharp");
    expect(wrapper.find("canvas").exists()).toBe(false);
  });

  it("is sharp at once with reduced motion", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener() {},
      removeEventListener() {},
    }));
    const wrapper = render();
    await nextTick();
    expect(wrapper.attributes("data-state")).toBe("sharp");
  });

  it("shows the picture in the server markup", async () => {
    const html = await renderToString(
      createSSRApp({ render: () => h(ImageEffectPixel, { src: "/photo.jpg", alt: "Mountains" }) }),
    );
    expect(html).toContain('alt="Mountains"');
    expect(html).not.toContain("opacity-0");
  });
});
