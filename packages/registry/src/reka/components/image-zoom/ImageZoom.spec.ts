import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { animate } from "motion-v";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, defineComponent, h } from "vue";
import { renderToString } from "vue/server-renderer";

import { ImageZoom } from ".";
import { zoomFrame } from "./frame";

// jsdom cannot play an animation, so each one ends at once.
vi.mock("motion-v", async (load) => ({
  ...(await load<typeof import("motion-v")>()),
  animate: vi.fn(() => ({ stop: vi.fn(), then: (done: () => void) => done() })),
}));

const image = () => h("img", { src: "/a.jpg", alt: "A lake" });
const find = (slot: string) => document.body.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
// Opening and closing wait for a few ticks, and no timer.
const settle = flushPromises;

function render(props: Record<string, unknown> = {}) {
  return mount(ImageZoom, { props, slots: { default: image }, attachTo: document.body });
}

async function open(props: Record<string, unknown> = {}) {
  const wrapper = render(props);
  await wrapper.get("button").trigger("click");
  await settle();
  return wrapper;
}

afterEach(() => {
  document.body.innerHTML = "";
  document.body.style.cssText = "";
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
// Runs before the hook above, so no zoom keeps a lock or a focus trap into the next test.
enableAutoUnmount(afterEach);

describe("zoomFrame", () => {
  const viewport = { width: 1032, height: 728 };

  it("centres a wide image at full width", () => {
    expect(zoomFrame(2, viewport)).toEqual({ left: 16, top: 114, width: 1000, height: 500 });
  });

  it("fits the height of a tall image", () => {
    expect(zoomFrame(0.5, viewport)).toMatchObject({ width: 300, height: 600 });
  });

  it("is empty in a viewport with no room", () => {
    expect(zoomFrame(1, { width: 0, height: 0 })).toMatchObject({ width: 0, height: 0 });
  });
});

describe("ImageZoom", () => {
  it("moves the image itself into a named dialog", async () => {
    const wrapper = render({ label: "Lake photo" });
    const element = wrapper.get("img").element;
    await wrapper.get("button").trigger("click");
    await settle();

    expect(find("image-zoom-content")?.getAttribute("aria-label")).toBe("Lake photo");
    expect(find("image-zoom-stage")?.querySelector("img")).toBe(element);
    expect(document.body.querySelectorAll("img")).toHaveLength(1);
    expect(wrapper.emitted("update:open")).toEqual([[true]]);
  });

  it("locks the scroll while open", async () => {
    await open();
    expect(document.body.style.overflow).toBe("hidden");
    find("image-zoom-content")!.click();
    await settle();
    expect(document.body.style.overflow).toBe("");
  });

  it("leaves a scroll lock that was there before", async () => {
    document.body.style.overflow = "hidden";
    await open();
    find("image-zoom-content")!.click();
    await settle();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("unlocks the scroll when removed while open", async () => {
    const wrapper = await open();
    wrapper.unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("tells the state of the button and the view", async () => {
    const wrapper = render();
    const button = wrapper.get("button");
    expect(button.attributes()).toMatchObject({
      "aria-haspopup": "dialog",
      "aria-expanded": "false",
      "data-state": "closed",
    });
    await button.trigger("click");
    await settle();

    expect(button.attributes()).toMatchObject({ "aria-expanded": "true", "data-state": "open" });
    expect(find("image-zoom-content")?.getAttribute("aria-modal")).toBe("true");
  });

  it("focuses the close button and keeps Tab inside", async () => {
    await open();
    const close = find("image-zoom-close")!;
    expect(document.activeElement).toBe(close);

    const tab = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });
    close.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(close);
  });

  it("lets clicks through while it closes", async () => {
    await open();
    // A close that has not ended yet.
    vi.mocked(animate).mockImplementationOnce(() => ({ stop: vi.fn(), then: () => {} }) as never);
    find("image-zoom-content")!.click();
    await settle();

    const content = find("image-zoom-content")!;
    expect(content.dataset.state).toBe("closed");
    expect(content.classList).toContain("data-[state=closed]:pointer-events-none");
  });

  it.each(["image-zoom-frame", "image-zoom-backdrop", "image-zoom-close"])(
    "puts the image back after a click on %s",
    async (slot) => {
      const wrapper = await open();
      const element = find("image-zoom-stage")!.querySelector("img");
      find(slot)!.click();
      await settle();

      expect(wrapper.get("button").find("img").element).toBe(element);
      expect(find("image-zoom-content")).toBeNull();
      expect(find("image-zoom-frame")!.style.cssText).toBe("");
    },
  );

  it("closes on Escape, unless that is prevented", async () => {
    const wrapper = await open({ onEscapeKeyDown: (event: Event) => event.preventDefault() });
    const press = () =>
      find("image-zoom-content")!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
      );
    press();
    await settle();
    expect(find("image-zoom-content")).not.toBeNull();

    await wrapper.setProps({ onEscapeKeyDown: () => {} });
    press();
    await settle();
    expect(find("image-zoom-content")).toBeNull();
  });

  it("leaves focus on the thumbnail when nothing had it", async () => {
    const wrapper = render({ defaultOpen: true });
    await settle();
    find("image-zoom-content")!.click();
    await settle();
    // FocusScope gives focus back in a timeout.
    await new Promise((resolve) => setTimeout(resolve));
    expect(document.activeElement).toBe(wrapper.get("button").element);
  });

  it("stays open when the parent keeps `open` true", async () => {
    // Without a listener, `defineModel` keeps the value itself.
    const wrapper = render({ open: true, "onUpdate:open": () => {} });
    await settle();
    find("image-zoom-content")!.click();
    await settle();
    expect(find("image-zoom-content")?.dataset.state).toBe("open");
    expect(wrapper.emitted("update:open")).toEqual([[false]]);

    await wrapper.setProps({ open: false });
    await settle();
    expect(find("image-zoom-content")).toBeNull();
  });

  it("animates the size and the place of the image", async () => {
    await open();
    expect(animate).toHaveBeenCalledWith(
      find("image-zoom-frame"),
      expect.objectContaining({ width: expect.any(Array), left: expect.any(Array) }),
      expect.objectContaining({ type: "spring" }),
    );
  });

  it("starts the next move from where the image is now", async () => {
    await open();
    // The page scrolled, or the window changed, since the last move ended.
    const box = { left: 5, top: 6, width: 7, height: 8 };
    vi.spyOn(find("image-zoom-frame")!, "getBoundingClientRect").mockReturnValue(box as DOMRect);
    find("image-zoom-content")!.click();
    await settle();

    expect(vi.mocked(animate).mock.calls[1]?.[1]).toMatchObject({
      left: [5, expect.any(Number)],
      top: [6, expect.any(Number)],
      width: [7, expect.any(Number)],
      height: [8, expect.any(Number)],
    });
  });

  it("fits the image again after a resize", async () => {
    await open();
    const frame = find("image-zoom-frame")!;
    frame.style.opacity = "0.5";
    vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(1032);
    vi.spyOn(document.documentElement, "clientHeight", "get").mockReturnValue(728);
    window.dispatchEvent(new Event("resize"));
    await settle();

    // jsdom gives the image no size, so its ratio is 1.
    expect(frame.style).toMatchObject({ width: "600px", height: "600px", opacity: "" });
  });

  it("does not animate the image with disableAnimation", async () => {
    await open({ disableAnimation: true });
    expect(animate).not.toHaveBeenCalled();
    expect(find("image-zoom-frame")!.style.width).not.toBe("");
  });

  it("only fades with reduced motion", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    await open();
    expect(animate).toHaveBeenCalledWith(
      find("image-zoom-frame"),
      { opacity: [0, 1] },
      expect.anything(),
    );
  });

  it("renders the image on the server", async () => {
    const App = defineComponent(() => () => h(ImageZoom, null, { default: image }));
    const html = await renderToString(createSSRApp(App));
    expect(html).toContain('alt="A lake"');
  });
});
