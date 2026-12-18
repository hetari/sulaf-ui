import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h } from "vue";

import { Masonry, MasonryItem } from ".";

enableAutoUnmount(afterEach);

const animate = vi.fn(() => ({ cancel() {}, effect: null }));

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  // jsdom has no layout and no Web Animations.
  vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(768);
  Object.assign(HTMLElement.prototype, { animate });
});

afterEach(() => {
  Reflect.deleteProperty(HTMLElement.prototype, "animate");
  animate.mockClear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function reduceMotion() {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("reduce"),
    addEventListener() {},
    removeEventListener() {},
  }));
}

/** Two items in one column, after they are measured and shown. */
async function show({ disableAnimation = false, fallback = false } = {}) {
  const getItems = (keys: string[]) => () => keys.map((key) => h(MasonryItem, { key }));
  const wrapper = mount(Masonry, {
    props: { disableAnimation, columnCount: 1, gap: 10 },
    slots: {
      default: getItems(["a", "b"]),
      ...(fallback && { fallback: () => h("p") }),
    },
    attachTo: document.body,
  });
  const getLast = () => wrapper.findAll<HTMLElement>('[data-slot="masonry-item"]').at(-1)!;
  await vi.waitFor(() => expect(getLast().element.style.visibility).toBe("visible"));
  return { wrapper, getLast };
}

describe("Masonry animation", () => {
  it("fades a new item in once", async () => {
    const { getLast } = await show();
    expect(getLast().classes()).toContain("motion-safe:animate-in");

    await getLast().trigger("animationend");
    expect(getLast().classes()).toEqual([]);
  });

  it("shows the items that replace the fallback at once", async () => {
    const { getLast } = await show({ fallback: true });
    expect(getLast().classes()).toEqual([]);
  });

  it("slides an item from its old place", async () => {
    const { wrapper, getLast } = await show();
    expect(animate).not.toHaveBeenCalled();

    await wrapper.setProps({ gap: 30 });
    expect(getLast().element.style.top).toBe("30px");
    expect(animate).toHaveBeenCalledExactlyOnceWith(
      { translate: ["0px -20px", "0px 0px"] },
      expect.anything(),
    );
  });

  it.each([
    ["disableAnimation", true],
    ["reduced motion", false],
  ])("adds no motion with %s", async (_, disableAnimation) => {
    if (!disableAnimation) reduceMotion();
    const { wrapper, getLast } = await show({ disableAnimation });
    expect(getLast().classes()).toEqual([]);

    await wrapper.setProps({ gap: 30 });
    expect(getLast().element.style.top).toBe("30px");
    expect(animate).not.toHaveBeenCalled();
  });
});
