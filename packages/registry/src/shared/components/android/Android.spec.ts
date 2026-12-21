import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import { Android } from ".";

describe("Android", () => {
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
    const wrapper = mount(Android, { props: { src: "/shot.png", alt: "Home screen" } });
    expect(wrapper.get("img").attributes()).toMatchObject({ src: "/shot.png", alt: "Home screen" });
  });

  it("prefers the recording to the screenshot, and plays it", async () => {
    const wrapper = mount(Android, { props: { src: "/shot.png", videoSrc: "/demo.mp4" } });
    await nextTick();
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.get("video").element.muted).toBe(true);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("prefers the slot to both", () => {
    const wrapper = mount(Android, {
      props: { src: "/shot.png", videoSrc: "/demo.mp4" },
      slots: { default: "Live screen" },
    });
    expect(wrapper.text()).toContain("Live screen");
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.find("video").exists()).toBe(false);
  });

  it("plays a new recording", async () => {
    const wrapper = mount(Android, { props: { videoSrc: "/demo.mp4" } });
    await nextTick();
    vi.mocked(HTMLMediaElement.prototype.play).mockClear();
    await wrapper.setProps({ videoSrc: "/next.mp4" });
    await nextTick();
    expect(wrapper.get("video").attributes("src")).toBe("/next.mp4");
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("does not autoplay with disableAnimation", async () => {
    const wrapper = mount(Android, { props: { videoSrc: "/demo.mp4", disableAnimation: true } });
    await nextTick();
    expect(wrapper.get("video").attributes("controls")).toBeDefined();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("does not autoplay when the user asks for reduced motion", async () => {
    vi.stubGlobal("matchMedia", () => ({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const wrapper = mount(Android, { props: { videoSrc: "/demo.mp4" } });
    await nextTick();
    expect(wrapper.get("video").attributes("controls")).toBeDefined();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("leaves autoplay out of the server HTML", async () => {
    const html = await renderToString(
      createSSRApp({ render: () => h(Android, { videoSrc: "/demo.mp4" }) }),
    );
    expect(html).toContain("<video");
    expect(html).not.toContain("autoplay");
  });
});
