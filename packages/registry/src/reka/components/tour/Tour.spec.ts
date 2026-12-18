import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import { Tour, TourNext, TourSpotlight, TourSpotlightRing, TourStep } from ".";

// Hooks run last to first, so the tour unmounts before the body is cleared.
afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
enableAutoUnmount(afterEach);

// jsdom has no layout, so each target gets a box. Both are below the viewport.
function addTarget(id: string, left: number) {
  const element = document.createElement("div");
  element.id = id;
  element.getBoundingClientRect = () => new DOMRect(left, 900, 100, 40);
  document.body.append(element);
}

async function render(disableAnimation = false) {
  addTarget("first", 100);
  addTarget("second", 500);
  const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const step = ref(0);
  const open = ref(true);
  mount(
    defineComponent({
      components: { Tour, TourNext, TourSpotlight, TourSpotlightRing, TourStep },
      setup: () => ({ open, step, disableAnimation }),
      template: `<Tour v-model:open="open" v-model:value="step" :disable-animation="disableAnimation">
        <TourSpotlight />
        <TourSpotlightRing />
        <TourStep target="#first"><TourNext /></TourStep>
        <TourStep target="#second"><TourNext /></TourStep>
      </Tour>`,
    }),
    { attachTo: document.body },
  );
  await flushPromises();
  return { open, step, scrollTo };
}

const classes = (slot: string) => document.querySelector(`[data-slot="${slot}"]`)!.className;
const stepElement = () => document.querySelector<HTMLElement>('[data-slot="tour-step"]');
const glideX = () => stepElement()!.style.getPropertyValue("--tw-enter-translate-x");
const ringLeft = () =>
  document.querySelector<HTMLElement>('[data-slot="tour-spotlight-ring"]')!.style.left;

describe("Tour animation", () => {
  it("animates by default", async () => {
    const { step, scrollTo } = await render(false);

    expect(classes("tour-spotlight")).toContain("starting:opacity-0");
    expect(classes("tour-spotlight-ring")).toContain("starting:opacity-0");
    expect(classes("tour-step")).toContain("motion-safe:data-[state=open]:zoom-in-95");
    expect(scrollTo.mock.calls[0]?.[0]).not.toHaveProperty("behavior", "instant");

    step.value = 1;
    await flushPromises();
    // The ring starts where it was, then glides to the next target.
    expect(ringLeft()).not.toBe("496px");
    await vi.waitFor(() => expect(ringLeft()).toBe("496px"));
  });

  it("moves the step from the place of the one before", async () => {
    const { step } = await render();
    stepElement()!.getBoundingClientRect = () => new DOMRect(50, 60, 320, 100);

    step.value = 1;
    await flushPromises();
    expect(glideX()).toBe("50px");
    expect(classes("tour-step")).not.toContain("zoom-in-95");
  });

  it("keeps the step and the layer until the exit animation ends", async () => {
    const { open, step } = await render();
    step.value = 1;
    await flushPromises();

    // jsdom has no CSS animations, so the exit animation is reported here.
    const computedStyle = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((...args) =>
      Object.assign(computedStyle(...args), { animationName: "exit" }),
    );
    vi.stubGlobal("CSS", { escape: (value: string) => value });
    const element = stepElement()!;
    open.value = false;
    await flushPromises();
    expect(stepElement()).toBe(element);
    expect(element.dataset.state).toBe("closed");
    expect(element.hasAttribute("inert")).toBe(true);
    expect(document.querySelector('[data-slot="tour-spotlight"]')).not.toBeNull();
    // The value is back at the start, but the step that fades out is still the last one.
    expect(step.value).toBe(0);

    const end = Object.assign(new Event("animationend"), { animationName: "exit" });
    element.dispatchEvent(end);
    await flushPromises();
    expect(stepElement()).toBeNull();
    expect(document.querySelector('[data-slot="tour-spotlight"]')).toBeNull();
  });

  it("has no animation with `disableAnimation`", async () => {
    const { open, step, scrollTo } = await render(true);

    expect(classes("tour-spotlight")).not.toContain("transition");
    expect(classes("tour-spotlight-ring")).not.toContain("transition");
    expect(classes("tour-step")).not.toContain("animate-in");
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "instant" }));

    step.value = 1;
    await flushPromises();
    expect(ringLeft()).toBe("496px");
    expect(glideX()).toBe("");

    open.value = false;
    await flushPromises();
    expect(stepElement()).toBeNull();
  });

  it("does not move with reduced motion", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const { step, scrollTo } = await render(false);

    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "instant" }));

    step.value = 1;
    await flushPromises();
    expect(ringLeft()).toBe("496px");
    expect(glideX()).toBe("");
  });
});
