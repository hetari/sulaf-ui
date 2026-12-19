import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import { Browser } from ".";

const play = vi.fn(() => Promise.resolve());
const pause = vi.fn();

describe("Browser", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it("shows the URL in the address bar", () => {
    const wrapper = mount(Browser, { props: { url: "sulaf.dev" } });
    expect(wrapper.text()).toContain("sulaf.dev");
  });

  it("leaves out the toolbar buttons in simple mode", () => {
    const full = mount(Browser);
    const simple = mount(Browser, { props: { mode: "simple" } });
    expect(full.findAll("svg").length).toBeGreaterThan(0);
    expect(simple.findAll("svg")).toHaveLength(0);
  });

  it("gives the screen the ratio", () => {
    const wrapper = mount(Browser, { props: { ratio: 2 } });
    const screen = wrapper.get<HTMLElement>("[data-slot=browser-screen]");
    expect(screen.element.style.aspectRatio).toBe("2");
  });

  it("shows the slot before the recording and the screenshot", () => {
    const wrapper = mount(Browser, {
      props: { src: "/shot.png", videoSrc: "/shot.mp4" },
      slots: { default: "<p>Live</p>" },
    });
    expect(wrapper.text()).toContain("Live");
    expect(wrapper.find("video").exists()).toBe(false);
    expect(wrapper.find("img").exists()).toBe(false);
  });

  it("shows the recording before the screenshot, and plays it", async () => {
    const wrapper = mount(Browser, { props: { src: "/shot.png", videoSrc: "/shot.mp4" } });
    await nextTick();
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.get("video").attributes("controls")).toBeUndefined();
    expect(play).toHaveBeenCalled();
  });

  it("does not play with animation off, and shows the controls", async () => {
    const wrapper = mount(Browser, { props: { videoSrc: "/shot.mp4", disableAnimation: true } });
    await nextTick();
    expect(wrapper.get("video").attributes("controls")).toBeDefined();
    expect(play).not.toHaveBeenCalled();
  });

  it("leaves the controls out of the server HTML, so hydration matches", async () => {
    const app = createSSRApp(() => h(Browser, { videoSrc: "/shot.mp4", disableAnimation: true }));
    expect(await renderToString(app)).not.toContain(" controls");
  });
});
