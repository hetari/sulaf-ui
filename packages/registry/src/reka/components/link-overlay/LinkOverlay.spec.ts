import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h } from "vue";

import { LinkBox, LinkOverlay } from ".";

describe("LinkOverlay", () => {
  it("renders one link inside a box that is not a link", () => {
    const wrapper = mount(LinkBox, {
      slots: { default: () => h(LinkOverlay, { href: "/post" }, () => "Title") },
    });
    expect(wrapper.element.tagName).toBe("DIV");
    expect(wrapper.find("a").attributes("href")).toBe("/post");
  });

  it("can render another element", () => {
    const wrapper = mount(LinkOverlay, {
      props: { asChild: true },
      slots: { default: () => h("button", "Open") },
    });
    expect(wrapper.element.tagName).toBe("BUTTON");
    expect(wrapper.attributes("data-slot")).toBe("link-overlay");
  });
});
