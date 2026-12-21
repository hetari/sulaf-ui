import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import { Iphone } from ".";

describe("Iphone", () => {
  beforeEach(() => {
    // jsdom does not implement playback.
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("shows a screenshot with its alt text", () => {
    const wrapper = mount(Iphone, { props: { src: "/shot.png", alt: "Home screen" } });
    expect(wrapper.get("img").attributes()).toMatchObject({ src: "/shot.png", alt: "Home screen" });
  });

  it("prefers the recording to the screenshot, and plays it", async () => {
    const wrapper = mount(Iphone, { props: { src: "/shot.png", videoSrc: "/demo.mp4" } });
    await nextTick();
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.get("video").element.muted).toBe(true);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("prefers the slot to both", () => {
    const wrapper = mount(Iphone, {
      props: { src: "/shot.png", videoSrc: "/demo.mp4" },
      slots: { default: "Live screen" },
    });
    expect(wrapper.text()).toContain("Live screen");
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.find("video").exists()).toBe(false);
  });

  it("does not play by itself with disableAnimation", async () => {
    const wrapper = mount(Iphone, { props: { videoSrc: "/demo.mp4", disableAnimation: true } });
    await nextTick();
    expect(wrapper.get("video").attributes("controls")).toBeDefined();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("does not play by itself when the user asks for reduced motion", async () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const wrapper = mount(Iphone, { props: { videoSrc: "/demo.mp4" } });
    await nextTick();
    expect(wrapper.get("video").attributes("controls")).toBeDefined();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("shows the controls after hydration for reduced motion", async () => {
    const render = () => h(Iphone, { videoSrc: "/demo.mp4" });
    const container = document.createElement("div");
    container.innerHTML = await renderToString(createSSRApp({ render }));
    vi.stubGlobal("matchMedia", () => ({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const app = createSSRApp({ render });
    app.mount(container);
    await nextTick();
    expect(container.querySelector("video")?.hasAttribute("controls")).toBe(true);
    app.unmount();
  });
});
