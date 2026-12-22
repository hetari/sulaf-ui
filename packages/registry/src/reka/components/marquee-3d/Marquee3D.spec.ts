import { type VueWrapper, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";

import { Marquee } from "../marquee";
import Marquee3D from "./Marquee3D.vue";

const images = ["/a.jpg", "/b.jpg", "/c.jpg", "/d.jpg"];

/** The image URLs of one column, without the copies that Marquee adds. */
const sources = (column: Pick<VueWrapper, "find">) =>
  column
    .find('[data-slot="marquee-track"]')
    .findAll("img")
    .map((img) => img.attributes("src"));

describe("Marquee3D", () => {
  it("shares the images over columns that alternate direction", () => {
    const wrapper = mount(Marquee3D, { props: { images, columns: 2 } });
    const columns = wrapper.findAllComponents(Marquee);

    expect(columns.map((column) => column.props("reverse"))).toEqual([false, true]);
    expect(columns.map(sources)).toEqual([
      ["/a.jpg", "/c.jpg"],
      ["/b.jpg", "/d.jpg"],
    ]);
  });

  it("fills every column when there are few images, and renders none for no images", () => {
    const few = mount(Marquee3D, { props: { images: ["/a.jpg"], columns: 3 } });
    expect(few.findAllComponents(Marquee).map(sources)).toEqual([
      ["/a.jpg"],
      ["/a.jpg"],
      ["/a.jpg"],
    ]);

    const none = mount(Marquee3D, { props: { images: [] } });
    expect(none.findAllComponents(Marquee)).toHaveLength(0);
  });

  it("hides the images from screen readers, and keeps the slot readable", () => {
    const wrapper = mount(Marquee3D, { props: { images }, slots: { default: "<h2>Hello</h2>" } });
    const backdrop = wrapper.get('[data-slot="marquee-3d-backdrop"]');

    expect(backdrop.attributes("aria-hidden")).toBe("true");
    expect(backdrop.attributes("inert")).toBeDefined();
    expect(wrapper.get("h2").element.closest("[inert]")).toBeNull();
    expect(wrapper.findAll("img").every((img) => img.attributes("alt") === "")).toBe(true);
    expect(backdrop.find("h2").exists()).toBe(false);
    expect(wrapper.get("h2").text()).toBe("Hello");
  });

  it("uses its defaults for the columns and the scrim", () => {
    const wrapper = mount(Marquee3D, { props: { images } });
    const columns = wrapper.findAllComponents(Marquee);

    expect(columns).toHaveLength(4);
    for (const column of columns) {
      expect(column.props()).toMatchObject({ orientation: "vertical", speed: 30, gap: 16 });
    }
    const scrim = wrapper.get<HTMLElement>('[data-slot="marquee-3d-scrim"]');
    expect(scrim.element.style.opacity).toBe("0.6");
  });

  it("applies speed, gap, dim, as and class", () => {
    const wrapper = mount(Marquee3D, {
      props: { images, speed: 50, gap: 8, dim: 0, as: "section", class: "min-h-64" },
    });

    expect(wrapper.element.tagName).toBe("SECTION");
    expect(wrapper.classes()).toContain("min-h-64");
    expect(wrapper.classes()).not.toContain("min-h-96");
    expect(wrapper.findComponent(Marquee).props()).toMatchObject({ speed: 50, gap: 8 });
    expect(wrapper.get<HTMLElement>('[data-slot="marquee-3d-plane"]').element.style.gap).toBe(
      "8px",
    );
    expect(wrapper.get<HTMLElement>('[data-slot="marquee-3d-scrim"]').element.style.opacity).toBe(
      "0",
    );
  });

  it("leaves the columns moving by default, so reduced motion decides", () => {
    const wrapper = mount(Marquee3D, { props: { images } });
    for (const column of wrapper.findAllComponents(Marquee)) {
      expect(column.attributes("data-disable-animation")).toBeUndefined();
      expect(column.attributes("data-paused")).toBeUndefined();
    }
  });

  it("renders on the server and hydrates without warnings", async () => {
    const app = () => createSSRApp({ render: () => h(Marquee3D, { images }) });
    const container = document.createElement("div");
    container.innerHTML = await renderToString(app());
    expect(container.querySelector("[inert] img")).not.toBeNull();

    const warn = vi.spyOn(console, "warn");
    const error = vi.spyOn(console, "error");
    const client = app();
    client.mount(container);

    expect(warn).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    client.unmount();
    vi.restoreAllMocks();
  });

  it("passes disableAnimation and paused to every column", () => {
    const wrapper = mount(Marquee3D, {
      props: { images, disableAnimation: true, paused: true },
    });
    for (const column of wrapper.findAllComponents(Marquee)) {
      expect(column.props("disableAnimation")).toBe(true);
      expect(column.props("paused")).toBe(true);
    }
  });
});
