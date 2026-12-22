import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import Announcement from "./Announcement.vue";
import AnnouncementArrow from "./AnnouncementArrow.vue";
import AnnouncementAscii from "./AnnouncementAscii.vue";
import AnnouncementClose from "./AnnouncementClose.vue";
import AnnouncementContent from "./AnnouncementContent.vue";
import AnnouncementTag from "./AnnouncementTag.vue";
import { asciiLevel } from "./ascii";

describe("Announcement", () => {
  it("can be a link", () => {
    const wrapper = mount(Announcement, { props: { as: "a" }, attrs: { href: "/news" } });
    expect(wrapper.element.tagName).toBe("A");
    expect(wrapper.attributes("data-slot")).toBe("announcement");
  });

  it("closes from its close button", async () => {
    const wrapper = mount(Announcement, {
      slots: { default: () => h(AnnouncementClose) },
    });
    const button = wrapper.get("button");
    expect(button.attributes("aria-label")).toBe("Dismiss");

    await button.trigger("click");
    expect(wrapper.emitted("update:open")).toEqual([[false]]);
    expect(wrapper.find('[data-slot="announcement"]').exists()).toBe(false);
  });

  it("moves focus to the next control when the focused close button leaves", async () => {
    const wrapper = mount(
      { render: () => [h(Announcement, null, () => h(AnnouncementClose)), h("a", { href: "#" })] },
      { attachTo: document.body },
    );
    const button = wrapper.get("button");
    (button.element as HTMLButtonElement).focus();

    await button.trigger("click");
    await nextTick();
    expect(document.activeElement).toBe(wrapper.get("a").element);
    wrapper.unmount();
  });

  it("shows the ASCII field only with the ascii prop", () => {
    const field = '[data-slot="announcement-ascii"]';
    expect(mount(Announcement).find(field).exists()).toBe(false);
    expect(
      mount(Announcement, { props: { ascii: true } })
        .find(field)
        .exists(),
    ).toBe(true);
  });

  it("is a full-width strip as a banner", () => {
    const wrapper = mount(Announcement, { props: { variant: "banner" } });
    expect(wrapper.classes()).toContain("rounded-none");
  });

  it("hides the action of the tag and the arrow from screen readers", () => {
    const wrapper = mount(Announcement, {
      slots: { default: () => h(AnnouncementTag, { action: "Read" }, () => "New") },
    });
    const action = wrapper.get('[data-slot="announcement-tag-action"]');
    expect(action.text()).toBe("Read");
    expect(action.attributes("aria-hidden")).toBe("true");
    expect(mount(AnnouncementArrow).attributes("aria-hidden")).toBe("true");
  });

  it("follows `open` when the parent holds it", async () => {
    const root = '[data-slot="announcement"]';
    const wrapper = mount(Announcement, { props: { open: false } });
    expect(wrapper.find(root).exists()).toBe(false);

    await wrapper.setProps({ open: true });
    expect(wrapper.find(root).exists()).toBe(true);
  });

  it("marks the strong fills, so the parts take their text color", () => {
    for (const variant of ["default", "destructive", "banner"] as const) {
      const wrapper = mount(Announcement, { props: { variant } });
      expect(wrapper.attributes("data-filled")).toBe("true");
      expect(wrapper.attributes("data-variant")).toBe(variant);
    }
    for (const variant of ["secondary", "outline"] as const) {
      expect(mount(Announcement, { props: { variant } }).attributes("data-filled")).toBeUndefined();
    }
  });

  it("leaves out the canvas with `asChild`, so your element is the root", () => {
    const wrapper = mount(Announcement, {
      props: { asChild: true, ascii: true },
      slots: { default: () => h("a", { href: "/news" }, "News") },
    });
    expect(wrapper.get("a").attributes("data-slot")).toBe("announcement");
    expect(wrapper.find("canvas").exists()).toBe(false);
  });

  it("passes the look, size and name to the close button", () => {
    const close = (props: Record<string, unknown>) =>
      mount(Announcement, { slots: { default: () => h(AnnouncementClose, props) } }).get("button");

    const plain = close({});
    expect(plain.attributes("type")).toBe("button");
    expect(plain.attributes("data-variant")).toBe("ghost");
    expect(plain.attributes("data-size")).toBe("icon-sm");

    const custom = close({ variant: "outline", size: "icon-xs", label: "Hide" });
    expect(custom.attributes("data-variant")).toBe("outline");
    expect(custom.attributes("data-size")).toBe("icon-xs");
    expect(custom.attributes("aria-label")).toBe("Hide");
  });

  it("has no action in a tag that was not given one", () => {
    const wrapper = mount(Announcement, {
      slots: { default: () => h(AnnouncementTag, null, () => "New") },
    });
    expect(wrapper.find('[data-slot="announcement-tag-action"]').exists()).toBe(false);
  });

  it("takes the tag action from the slot over the prop", () => {
    const wrapper = mount(Announcement, {
      slots: {
        default: () =>
          h(AnnouncementTag, { action: "Read" }, { default: () => "New", action: () => "Open" }),
      },
    });
    expect(wrapper.get('[data-slot="announcement-tag-action"]').text()).toBe("Open");
  });
});

describe("Announcement focus", () => {
  function render(children: () => unknown[]) {
    return mount({ render: children }, { attachTo: document.body });
  }
  const announcement = (props: Record<string, unknown> = {}) =>
    h(Announcement, props, () => h(AnnouncementClose));

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("goes to the previous control when nothing follows", async () => {
    const wrapper = render(() => [h("a", { href: "#" }), announcement()]);
    (wrapper.get("button").element as HTMLButtonElement).focus();

    await wrapper.get("button").trigger("click");
    await flushPromises();
    expect(document.activeElement).toBe(wrapper.get("a").element);
    wrapper.unmount();
  });

  it("stays on the button when the parent keeps the announcement", async () => {
    const wrapper = render(() => [
      announcement({ open: true, "onUpdate:open": () => {} }),
      h("a", { href: "#" }),
    ]);
    const button = wrapper.get("button");
    (button.element as HTMLButtonElement).focus();

    await button.trigger("click");
    await flushPromises();
    expect(document.activeElement).toBe(button.element);
    wrapper.unmount();
  });

  it("does not move when the close button did not have it", async () => {
    const wrapper = render(() => [h("input"), announcement(), h("a", { href: "#" })]);
    (wrapper.get("input").element as HTMLInputElement).focus();

    await wrapper.get("button").trigger("click");
    await flushPromises();
    expect(document.activeElement).toBe(wrapper.get("input").element);
    wrapper.unmount();
  });
});

describe("Announcement motion", () => {
  const parts = (disableAnimation: boolean) =>
    mount(Announcement, {
      props: { disableAnimation },
      slots: {
        default: () => [h(AnnouncementTag, { action: "Read" }, () => "New"), h(AnnouncementArrow)],
      },
    });

  it("moves the tag and the arrow only for users who allow motion", () => {
    const wrapper = parts(false);
    const tag = wrapper.get('[data-slot="announcement-tag"]').classes();
    const arrow = wrapper.get('[data-slot="announcement-arrow"]').classes();

    expect(tag.some((name) => name.includes("motion-safe:transition"))).toBe(true);
    expect(arrow).toContain("motion-safe:transition-transform");
    for (const name of [...tag, ...arrow]) {
      if (name.includes("transition-transform") || name.includes("translate-x-")) {
        expect(name).toContain("motion-safe:");
      }
    }
  });

  it("gives the tag and the arrow no motion with disableAnimation", () => {
    const wrapper = parts(true);
    for (const slot of ["announcement-tag", "announcement-arrow"]) {
      const classes = wrapper.get(`[data-slot="${slot}"]`).classes();
      expect(classes.some((name) => name.includes("motion-safe:"))).toBe(false);
    }
  });
});

describe("AnnouncementAscii", () => {
  // jsdom has no canvas, so this counts draws: each one clears the surface once.
  function setup(props: Record<string, unknown> = {}, reduce = false) {
    const clearRect = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      clearRect,
      setTransform: vi.fn(),
      fillText: vi.fn(),
    } as unknown as CanvasRenderingContext2D);
    const frames = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: reduce && query.includes("reduce"),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const wrapper = mount(Announcement, {
      props,
      slots: { default: () => h(AnnouncementAscii) },
      attachTo: document.body,
    });
    return { wrapper, clearRect, frames };
  }

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.documentElement.className = "";
    document.body.innerHTML = "";
  });

  it("is hidden from screen readers", () => {
    const { wrapper } = setup();
    expect(wrapper.get("canvas").attributes("aria-hidden")).toBe("true");
    wrapper.unmount();
  });

  it("runs when motion is allowed", async () => {
    const { wrapper, frames } = setup();
    await flushPromises();
    expect(frames).toHaveBeenCalled();
    wrapper.unmount();
  });

  it.each([
    ["disableAnimation", { disableAnimation: true }, false],
    ["reduced motion", { disableAnimation: false }, true],
  ])("draws a still frame with %s", async (_, props, reduce) => {
    const { wrapper, clearRect, frames } = setup(props, reduce);
    await flushPromises();
    expect(frames).not.toHaveBeenCalled();
    expect(clearRect).toHaveBeenCalled();
    wrapper.unmount();
  });

  it("redraws a still frame after a new theme and at the end of a color fade", async () => {
    const { wrapper, clearRect } = setup({ disableAnimation: true });
    await flushPromises();

    clearRect.mockClear();
    document.documentElement.classList.add("dark");
    await flushPromises();
    expect(clearRect).toHaveBeenCalled();

    clearRect.mockClear();
    wrapper.element.dispatchEvent(new Event("transitionend"));
    expect(clearRect).toHaveBeenCalled();
    wrapper.unmount();
  });
});

describe("Announcement SSR", () => {
  it("renders on the server and hydrates without warnings", async () => {
    const App = {
      render: () =>
        h(Announcement, { ascii: true }, () => [
          h(AnnouncementTag, { action: "Read" }, () => "New"),
          h(AnnouncementContent, { as: "a", href: "/news" }, () => "Version 2"),
          h(AnnouncementArrow),
          h(AnnouncementClose),
        ]),
    };
    const html = await renderToString(createSSRApp(App));
    expect(html).toContain('data-slot="announcement-ascii"');
    expect(html).toContain("Version 2");

    const host = document.createElement("div");
    host.innerHTML = html;
    document.body.append(host);
    const warn = vi.spyOn(console, "warn");
    const error = vi.spyOn(console, "error");
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const app = createSSRApp(App);
    app.mount(host);
    await flushPromises();

    expect(warn).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    app.unmount();
    host.remove();
    vi.restoreAllMocks();
  });
});

describe("asciiLevel", () => {
  const frame = { width: 600, height: 44, time: 7, mirrored: false, pointer: null };

  it("stays between 0 and 1", () => {
    for (let x = 0; x < frame.width; x += 6) {
      const level = asciiLevel(x, 25, frame);
      expect(level).toBeGreaterThanOrEqual(0);
      expect(level).toBeLessThanOrEqual(1);
    }
  });

  it("puts the form near the left edge when mirrored", () => {
    const middle = frame.height / 2;
    const total = (mirrored: boolean) => {
      let sum = 0;
      for (let x = 0; x < frame.width / 3; x += 6) {
        sum += asciiLevel(x, middle, { ...frame, mirrored });
      }
      return sum;
    };
    expect(total(true)).toBeGreaterThan(total(false));
  });

  it("is brighter under the pointer", () => {
    const pointed = { ...frame, pointer: { x: 100, y: 22 } };
    expect(asciiLevel(100, 22, pointed)).toBeGreaterThan(asciiLevel(100, 22, frame));
  });
});
