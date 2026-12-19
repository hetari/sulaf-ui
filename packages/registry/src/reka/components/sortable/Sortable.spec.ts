import { Feedback } from "@dnd-kit/dom";
import { DragDropProvider, DragOverlay } from "@dnd-kit/vue";
import { useSortable } from "@dnd-kit/vue/sortable";
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, toValue } from "vue";

import { Sortable, SortableContent, SortableItem, SortableOverlay } from ".";
import { MOVE } from "./motion";

vi.mock("@dnd-kit/vue/sortable", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@dnd-kit/vue/sortable")>();
  return { ...actual, useSortable: vi.fn(actual.useSortable) };
});

function setup(disableAnimation: boolean, reducedMotion = false) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reducedMotion && query.includes("reduce"),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  vi.mocked(useSortable).mockClear();

  const wrapper = mount(
    defineComponent({
      components: { Sortable, SortableContent, SortableItem, SortableOverlay },
      setup: () => ({ disableAnimation }),
      template: `
        <Sortable :model-value="['a']" :disable-animation="disableAnimation">
          <SortableContent><SortableItem value="a">a</SortableItem></SortableContent>
          <SortableOverlay />
        </Sortable>`,
    }),
  );

  const plugins = wrapper.findComponent(DragDropProvider).props("plugins") as (
    defaults: unknown[],
  ) => unknown[];

  return {
    itemClass: wrapper.find('[data-slot="sortable-item"]').classes(),
    overlayClass: wrapper.find('[data-slot="sortable-overlay"]').classes(),
    transition: toValue(vi.mocked(useSortable).mock.calls[0]![0].transition),
    dropAnimation: wrapper.findComponent(DragOverlay).props("dropAnimation"),
    // dnd-kit keeps the options of the last `Feedback`.
    feedback: plugins([])
      .filter((plugin) => (plugin as { plugin?: unknown }).plugin === Feedback)
      .pop() as { options: unknown } | undefined,
  };
}

const still = { dropAnimation: { duration: 0 }, keyboardTransition: null };

describe("Sortable animation", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("moves with one timing and drops on a spring by default", () => {
    const { transition, dropAnimation, feedback } = setup(false);
    expect(transition).toEqual(MOVE);
    expect(dropAnimation).toBeUndefined();
    expect(feedback?.options).toEqual({
      dropAnimation: expect.any(Function),
      keyboardTransition: MOVE,
    });
  });

  it("lifts the item and the overlay only without disableAnimation", () => {
    const itemMotion = "motion-safe:transition-[opacity,box-shadow]";
    const overlayMotion = "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:scale-[1.02]";

    const animated = setup(false);
    expect(animated.itemClass).toContain(itemMotion);
    expect(animated.overlayClass).toContain(overlayMotion);

    const motionless = setup(true);
    expect(motionless.itemClass).not.toContain(itemMotion);
    expect(motionless.overlayClass).not.toContain(overlayMotion);
  });

  it.each([
    ["disableAnimation is true", true, false],
    ["the user asks for reduced motion", false, true],
  ])("does not animate when %s", (_name, disableAnimation, reducedMotion) => {
    const { transition, dropAnimation, feedback } = setup(disableAnimation, reducedMotion);
    expect(transition).toBeNull();
    expect(dropAnimation).toEqual({ duration: 0 });
    expect(feedback?.options).toEqual(still);
  });
});
