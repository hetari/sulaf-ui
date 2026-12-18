import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { type VNode, computed, defineComponent, h } from "vue";

import { type MediaPlayerContext, provideMediaPlayerContext } from "./context";
import MediaPlayerControls from "./MediaPlayerControls.vue";
import MediaPlayerIconSwap from "./MediaPlayerIconSwap.vue";
import { popupMotion } from "./motion";

// jsdom cannot load Video.js, so the part gets a context with only what it reads.
function mountPart(part: () => VNode, disableAnimation: boolean) {
  return mount(
    defineComponent(() => {
      provideMediaPlayerContext({
        controlsVisible: computed(() => false),
        disableAnimation: computed(() => disableAnimation),
      } as unknown as MediaPlayerContext);
      return part;
    }),
  );
}

function controlsClasses(disableAnimation: boolean) {
  const wrapper = mountPart(() => h(MediaPlayerControls), disableAnimation);
  return wrapper.get('[data-slot="media-player-controls"]').classes();
}

/** The classes of the hidden icon, then of the shown one. */
function iconClasses(disableAnimation: boolean) {
  const wrapper = mountPart(() => h(MediaPlayerIconSwap, { active: true }), disableAnimation);
  return wrapper.findAll("span > span").map((icon) => icon.classes());
}

const isMotion = (name: string) =>
  ["transition", "translate", "duration", "animate"].some((part) => name.includes(part));

describe("MediaPlayer motion", () => {
  it("has no motion with disableAnimation", () => {
    expect(controlsClasses(true).filter(isMotion)).toEqual([]);
    expect(popupMotion(true)).toBe("animate-none!");
  });

  it("only fades for users who ask for reduced motion", () => {
    const classes = controlsClasses(false);
    expect(classes).toContain("motion-reduce:transition-opacity");
    for (const name of classes.filter((c) => c.includes("translate"))) {
      expect(name.startsWith("motion-safe:")).toBe(true);
    }
    expect(popupMotion(false)).toContain("motion-reduce:[--tw-enter-scale:1]!");
  });

  it("swaps two icons, and at once with disableAnimation", () => {
    expect(iconClasses(true).flat().filter(isMotion)).toEqual([]);
    for (const disabled of [true, false]) {
      const [hidden, shown] = iconClasses(disabled);
      expect(hidden).toContain("opacity-0");
      expect(shown).not.toContain("opacity-0");
    }
    expect(iconClasses(false)[0]).toContain("motion-safe:scale-90");
  });
});
