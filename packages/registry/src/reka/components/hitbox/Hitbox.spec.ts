import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import Hitbox from "./Hitbox.vue";

describe("Hitbox", () => {
  it("maps size names to a length and passes custom lengths through", () => {
    expect(mount(Hitbox, { props: { size: "lg" } }).attributes("style")).toContain("16px");
    expect(mount(Hitbox, { props: { size: "18px" } }).attributes("style")).toContain("18px");
  });

  it("puts its classes on the child with as-child", () => {
    const wrapper = mount(Hitbox, {
      props: { asChild: true },
      slots: { default: "<button>Close</button>" },
    });
    expect(wrapper.element.tagName).toBe("BUTTON");
    expect(wrapper.attributes("data-slot")).toBe("hitbox");
  });
});
