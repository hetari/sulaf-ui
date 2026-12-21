import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, nextTick, ref } from "vue";

import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelMinimize,
  FloatingPanelOutlet,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from ".";
import { fitRect, resizeRect } from "./geometry";
import { persistedPanels } from "./usePersistedFloatingPanel";

enableAutoUnmount(afterEach);

const limits = {
  viewport: { width: 1000, height: 800 },
  min: { width: 200, height: 100 },
  allowOverflow: false,
};
const start = { x: 100, y: 100, width: 400, height: 300 };

async function render(disableAnimation = false) {
  const open = ref(true);
  mount(
    defineComponent({
      components: {
        FloatingPanel,
        FloatingPanelBody,
        FloatingPanelContent,
        FloatingPanelHeader,
        FloatingPanelMinimize,
        FloatingPanelTitle,
      },
      setup: () => ({ open, disableAnimation }),
      template: `<FloatingPanel v-model:open="open" :disable-animation="disableAnimation">
        <FloatingPanelContent disable-portal>
          <FloatingPanelHeader>
            <FloatingPanelTitle>Notes</FloatingPanelTitle>
            <FloatingPanelMinimize />
          </FloatingPanelHeader>
          <FloatingPanelBody>Body</FloatingPanelBody>
        </FloatingPanelContent>
      </FloatingPanel>`,
    }),
    { attachTo: document.body },
  );
  await flushPromises();
  return open;
}

const get = (slot: string) => document.querySelector<HTMLElement>(`[data-slot="${slot}"]`)!;
const panel = () => get("floating-panel-content");

describe("geometry", () => {
  it("keeps the panel inside the viewport", () => {
    expect(fitRect({ ...start, x: 900, y: -20 }, limits)).toMatchObject({ x: 600, y: 0 });
  });

  it("keeps the far side still when the near side is resized", () => {
    expect(resizeRect(start, "nw", 50, 20, limits)).toEqual({
      x: 150,
      y: 120,
      width: 350,
      height: 280,
    });
  });

  it("stops at the minimum size", () => {
    expect(resizeRect(start, "se", -999, -999, limits)).toMatchObject({ width: 200, height: 100 });
  });
});

describe("FloatingPanel", () => {
  it("is a dialog named by its title", async () => {
    await render();
    expect(panel().getAttribute("role")).toBe("dialog");
    const title = get("floating-panel-title");
    expect(panel().getAttribute("aria-labelledby")).toBe(title.id);
  });

  it("minimizes and restores", async () => {
    await render();
    get("floating-panel-minimize").click();
    await flushPromises();
    expect(panel().dataset.stage).toBe("minimized");
    expect(get("floating-panel-minimize").getAttribute("aria-label")).toBe("Restore");
  });

  it("closes on Escape", async () => {
    const open = await render();
    panel().dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
    );
    await flushPromises();
    expect(open.value).toBe(false);
  });

  it("has motion classes unless animation is off", async () => {
    await render();
    expect(panel().className).toContain("motion-safe:transition");
  });

  it("has no motion classes with disableAnimation", async () => {
    await render(true);
    expect(panel().className).not.toContain("motion-safe:");
  });
});

describe("FloatingPanel with persist", () => {
  afterEach(() => {
    persistedPanels.clear();
  });

  async function renderApp() {
    const page = ref(true);
    const open = ref(false);
    mount(
      defineComponent({
        components: {
          FloatingPanel,
          FloatingPanelClose,
          FloatingPanelContent,
          FloatingPanelOutlet,
          FloatingPanelTitle,
          FloatingPanelTrigger,
        },
        setup: () => ({ page, open }),
        template: `<FloatingPanel v-if="page" v-model:open="open" persist="notes">
          <FloatingPanelTrigger>Open</FloatingPanelTrigger>
          <FloatingPanelContent>
            <FloatingPanelTitle>Notes</FloatingPanelTitle>
            <FloatingPanelClose />
          </FloatingPanelContent>
        </FloatingPanel>
        <FloatingPanelOutlet />`,
      }),
      { attachTo: document.body },
    );
    await flushPromises();
    get("floating-panel-trigger").click();
    await flushPromises();
    return { page, open };
  }

  const panels = () => document.querySelectorAll('[data-slot="floating-panel-content"]');

  it("keeps v-model working while the page is mounted", async () => {
    const { open } = await renderApp();
    expect(open.value).toBe(true);
    open.value = false;
    await flushPromises();
    expect(panel()?.dataset.state ?? "closed").toBe("closed");
  });

  it("stays after its page unmounts, and is not copied when the page returns", async () => {
    const { page, open } = await renderApp();
    page.value = false;
    await flushPromises();
    expect(panels()).toHaveLength(1);

    open.value = false;
    page.value = true;
    await flushPromises();
    await nextTick();
    expect(panels()).toHaveLength(1);
    // The kept panel wins over the new page.
    expect(open.value).toBe(true);
  });

  it("is forgotten when closed away from its page", async () => {
    const { page } = await renderApp();
    page.value = false;
    await flushPromises();
    get("floating-panel-close").click();
    await new Promise((resolve) => setTimeout(resolve));
    await flushPromises();
    expect(panels()).toHaveLength(0);
    expect(persistedPanels.size).toBe(0);
  });
});
