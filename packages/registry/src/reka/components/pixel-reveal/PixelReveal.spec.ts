import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import PixelReveal from "./PixelReveal.vue";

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
  const wrapper = mount(PixelReveal, { props, slots: { default: "first", reveal: "second" } });
  wrappers.push(wrapper);
  return wrapper;
}

const hidden = (wrapper: ReturnType<typeof render>, part: "before" | "after") =>
  wrapper.get(`[data-slot=pixel-reveal-${part}]`).attributes("aria-hidden");
const pixels = (wrapper: ReturnType<typeof render>) =>
  wrapper.get("[data-slot=pixel-reveal-pixels]");

describe("PixelReveal", () => {
  it("draws one square for each cell", () => {
    const wrapper = render({ columns: 4, rows: 3 });
    expect(pixels(wrapper).element.children).toHaveLength(12);
  });

  it("changes the picture only after the squares cover it", async () => {
    const wrapper = render({ duration: 400 });
    await wrapper.trigger("click");
    expect(pixels(wrapper).attributes("data-covered")).toBe("");
    expect(hidden(wrapper, "after")).toBe("true");

    vi.advanceTimersByTime(480);
    await nextTick();
    expect(pixels(wrapper).attributes("data-covered")).toBeUndefined();
    expect(hidden(wrapper, "after")).toBeUndefined();
    expect(hidden(wrapper, "before")).toBe("true");
  });

  it("keeps the picture when turned back before the change", async () => {
    const wrapper = render();
    await wrapper.trigger("click");
    await wrapper.trigger("click");
    expect(pixels(wrapper).attributes("data-covered")).toBeUndefined();
    vi.advanceTimersByTime(1000);
    await nextTick();
    expect(hidden(wrapper, "before")).toBeUndefined();
  });

  it("changes at once with disableAnimation, with no squares", async () => {
    const wrapper = render({ disableAnimation: true });
    await wrapper.trigger("click");
    expect(wrapper.find("[data-slot=pixel-reveal-pixels]").exists()).toBe(false);
    expect(hidden(wrapper, "after")).toBeUndefined();
    expect(wrapper.emitted("update:swapped")).toEqual([[true]]);
  });

  it("changes at once when the user asks for reduced motion", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const wrapper = render();
    await nextTick();
    await wrapper.trigger("click");
    expect(pixels(wrapper).attributes("data-covered")).toBeUndefined();
    expect(hidden(wrapper, "after")).toBeUndefined();
  });

  it("covers again when turned back while the squares clear", async () => {
    const wrapper = render({ duration: 400 });
    await wrapper.trigger("click");
    vi.advanceTimersByTime(480);
    await nextTick();

    await wrapper.trigger("click");
    expect(pixels(wrapper).attributes("data-covered")).toBe("");
    expect(hidden(wrapper, "after")).toBeUndefined();

    vi.advanceTimersByTime(480);
    await nextTick();
    expect(pixels(wrapper).attributes("data-covered")).toBeUndefined();
    expect(hidden(wrapper, "before")).toBeUndefined();
    expect(hidden(wrapper, "after")).toBe("true");
  });

  it("changes at once when animation is turned off during the cover", async () => {
    const wrapper = render();
    await wrapper.trigger("click");
    await wrapper.setProps({ disableAnimation: true });
    expect(wrapper.find("[data-slot=pixel-reveal-pixels]").exists()).toBe(false);
    expect(hidden(wrapper, "after")).toBeUndefined();
  });

  it("is a named toggle button", async () => {
    const wrapper = render({ "aria-label": "Show the other photo" });
    expect(wrapper.attributes("role")).toBe("button");
    expect(wrapper.attributes("tabindex")).toBe("0");
    expect(wrapper.attributes("aria-label")).toBe("Show the other photo");
    expect(wrapper.attributes("aria-pressed")).toBe("false");
    await wrapper.trigger("click");
    expect(wrapper.attributes("aria-pressed")).toBe("true");
  });

  it.each(["Enter", " "])("toggles on the %j key", async (key) => {
    const wrapper = render();
    await wrapper.trigger("keydown", { key });
    await wrapper.trigger("keydown", { key });
    await wrapper.trigger("keydown", { key });
    expect(wrapper.emitted("update:swapped")).toEqual([[true], [false], [true]]);
    expect(wrapper.attributes("aria-pressed")).toBe("true");
  });

  it("does not toggle or take focus when disabled", async () => {
    const wrapper = render({ disabled: true });
    expect(wrapper.attributes("tabindex")).toBeUndefined();
    expect(wrapper.attributes("aria-disabled")).toBe("true");
    await wrapper.trigger("click");
    await wrapper.trigger("keydown", { key: "Enter" });
    await wrapper.trigger("keydown", { key: " " });
    expect(wrapper.emitted("update:swapped")).toBeUndefined();
    expect(wrapper.attributes("aria-pressed")).toBe("false");
  });

  it("renders on the server with the first picture and clear squares", async () => {
    const app = createSSRApp({
      render: () => h(PixelReveal, null, { default: () => "first", reveal: () => "second" }),
    });
    const host = document.createElement("div");
    host.innerHTML = await renderToString(app);
    const part = (name: string) => host.querySelector(`[data-slot=pixel-reveal-${name}]`);
    expect(part("before")?.getAttribute("aria-hidden")).toBeNull();
    expect(part("after")?.getAttribute("aria-hidden")).toBe("true");
    expect(part("pixels")?.hasAttribute("data-covered")).toBe(false);
    expect(part("pixels")?.children).toHaveLength(49);
  });
});
