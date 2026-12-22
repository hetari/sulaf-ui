import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";

import { CursorBody, CursorMessage, CursorName, CursorPointer } from ".";
import Cursor from "./Cursor.vue";

const base = { x: 40, y: 24, name: "Sara" };

const styleOf = (props: Record<string, unknown>) =>
  mount(Cursor, { props: { ...base, ...props } }).attributes("style");

describe("Cursor", () => {
  it("places its tip at x and y, on the physical left", () => {
    const style = styleOf({});
    expect(style).toContain("translate: 40px 24px");
    expect(style).toContain("left: 0px");
    expect(mount(Cursor, { props: base }).attributes("dir")).toBe("ltr");
  });

  it("takes negative and decimal positions", () => {
    expect(styleOf({ x: -12.5, y: 0 })).toContain("translate: -12.5px 0px");
  });

  it("moves when the position changes", async () => {
    const wrapper = mount(Cursor, { props: base });
    await wrapper.setProps({ x: 200, y: 100 });
    expect(wrapper.attributes("style")).toContain("translate: 200px 100px");
  });

  it("shows the name, and the message only when there is one", async () => {
    const wrapper = mount(Cursor, { props: base });
    expect(wrapper.text()).toBe("Sara");
    expect(wrapper.find('[data-slot="cursor-message"]').exists()).toBe(false);
    await wrapper.setProps({ message: "Look here" });
    expect(wrapper.get('[data-slot="cursor-message"]').text()).toBe("Look here");
  });

  it("uses the primary color unless one is given", () => {
    expect(styleOf({})).toContain("--cursor-color: var(--primary)");
    expect(styleOf({ color: "var(--chart-1)" })).toContain("--cursor-color: var(--chart-1)");
  });

  it("hides the arrow from screen readers", () => {
    const wrapper = mount(Cursor, { props: base });
    expect(wrapper.get('[data-slot="cursor-pointer"]').attributes("aria-hidden")).toBe("true");
  });

  it("glides unless disableAnimation or reduced motion", () => {
    const moving = mount(Cursor, { props: base }).classes();
    expect(moving).toContain("transition-[translate]");
    expect(moving).toContain("motion-reduce:transition-none");

    const still = mount(Cursor, { props: { ...base, disableAnimation: true } }).classes();
    expect(still).toContain("transition-none");
    expect(still).not.toContain("transition-[translate]");
  });

  it("merges a class from the user", () => {
    const wrapper = mount(Cursor, { props: { ...base, class: "duration-500" } });
    expect(wrapper.classes()).toContain("duration-500");
    expect(wrapper.classes()).not.toContain("duration-150");
  });

  it("renders its position on the server", async () => {
    const html = await renderToString(createSSRApp({ render: () => h(Cursor, base) }));
    expect(html).toContain("translate:40px 24px");
  });

  it("draws your parts in place of its own", () => {
    const wrapper = mount(Cursor, {
      props: base,
      slots: { default: () => h(CursorName, () => "Omar") },
    });
    expect(wrapper.text()).toBe("Omar");
    expect(wrapper.find('[data-slot="cursor-pointer"]').exists()).toBe(false);
  });

  it("shows only the arrow with no name and no message", () => {
    const wrapper = mount(Cursor, { props: { x: 0, y: 0 } });
    expect(wrapper.find('[data-slot="cursor-body"]').exists()).toBe(false);
  });

  it("shows a message with no name", () => {
    const wrapper = mount(Cursor, { props: { x: 0, y: 0, message: "Look here" } });
    expect(wrapper.get('[data-slot="cursor-body"]').text()).toBe("Look here");
    expect(wrapper.find('[data-slot="cursor-name"]').exists()).toBe(false);
  });

  it("reads the name and the message in their own direction", () => {
    const wrapper = mount(Cursor, { props: { ...base, message: "انظر هنا" } });
    expect(wrapper.get('[data-slot="cursor-name"]').attributes("dir")).toBe("auto");
    expect(wrapper.get('[data-slot="cursor-message"]').attributes("dir")).toBe("auto");
  });

  it("merges a class from the user on each part", () => {
    for (const part of [CursorBody, CursorMessage, CursorName, CursorPointer]) {
      expect(mount(part, { props: { class: "opacity-50" } }).classes()).toContain("opacity-50");
    }
  });
});
