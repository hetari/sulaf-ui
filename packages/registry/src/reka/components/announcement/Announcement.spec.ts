import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h } from "vue";

import Announcement from "./Announcement.vue";
import AnnouncementArrow from "./AnnouncementArrow.vue";
import AnnouncementClose from "./AnnouncementClose.vue";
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

  it("has no light without animation", () => {
    expect(mount(Announcement).find('[data-slot="border-beam"]').exists()).toBe(true);
    const still = mount(Announcement, { props: { disableAnimation: true } });
    expect(still.find('[data-slot="border-beam"]').exists()).toBe(false);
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

  it("is a full-width strip with no light as a banner", () => {
    const wrapper = mount(Announcement, { props: { variant: "banner" } });
    expect(wrapper.classes()).toContain("rounded-none");
    expect(wrapper.find('[data-slot="border-beam"]').exists()).toBe(false);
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

  it("is brighter under the pointer", () => {
    const pointed = { ...frame, pointer: { x: 100, y: 22 } };
    expect(asciiLevel(100, 22, pointed)).toBeGreaterThan(asciiLevel(100, 22, frame));
  });
});
