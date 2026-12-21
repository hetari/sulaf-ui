import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";

import { SelectionToolbar, SelectionToolbarItem } from ".";

enableAutoUnmount(afterEach);

async function render(disableAnimation: boolean) {
  mount(
    defineComponent({
      components: { SelectionToolbar, SelectionToolbarItem },
      setup: () => ({ disableAnimation }),
      template: `<SelectionToolbar :open="true" :disable-animation="disableAnimation">
        <SelectionToolbarItem aria-label="Bold">B</SelectionToolbarItem>
      </SelectionToolbar>`,
    }),
    { attachTo: document.body },
  );
  await flushPromises();
  const get = (slot: string) => document.querySelector(`[data-slot="${slot}"]`)!;
  return { toolbar: get("selection-toolbar"), item: get("selection-toolbar-item") };
}

describe("SelectionToolbarItem copy", () => {
  afterEach(() => vi.unstubAllGlobals());

  async function copyWith(writeText: () => Promise<void>) {
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    mount(
      defineComponent({
        components: { SelectionToolbar, SelectionToolbarItem },
        // A failed copy rejects, as it does in the browser.
        errorCaptured: () => false,
        // jsdom has no selection, so the parent holds the toolbar open.
        template: `<SelectionToolbar :open="true" @update:open="() => {}">
          <SelectionToolbarItem command="copy" aria-label="Copy">C</SelectionToolbarItem>
        </SelectionToolbar>`,
      }),
      { attachTo: document.body },
    );
    await flushPromises();
    document.querySelector<HTMLElement>('[data-slot="selection-toolbar-item"]')!.click();
    await flushPromises();
    return {
      status: document.querySelector('[role="status"]')!.textContent,
      // The wrapper of the icon carries the swap classes.
      check: document.querySelector('[data-slot="selection-toolbar-item"] svg')!.parentElement!,
    };
  }

  it("shows a check mark and announces it after a copy", async () => {
    const { status, check } = await copyWith(() => Promise.resolve());
    expect(status).toBe("Copied");
    expect(check.classList).not.toContain("opacity-0");
  });

  it("shows nothing when the copy fails", async () => {
    const { status, check } = await copyWith(() => Promise.reject(new Error("denied")));
    expect(status).toBe("");
    expect(check.classList).toContain("opacity-0");
  });
});

describe("SelectionToolbar animation", () => {
  it("turns all animation off with disableAnimation", async () => {
    const { toolbar } = await render(true);

    expect(toolbar.classList).toContain("animate-none!");
    expect(toolbar.hasAttribute("disableanimation")).toBe(false);
  });

  // jsdom applies no CSS, so check the classes that handle reduced motion.
  it("drops zoom, slide and press scale for reduced motion", async () => {
    const { toolbar, item } = await render(false);

    expect(toolbar.classList).not.toContain("animate-none!");
    expect(toolbar.classList).toContain("motion-reduce:[--tw-enter-scale:1]!");
    expect(toolbar.classList).toContain("motion-reduce:[--tw-exit-scale:1]!");
    expect(toolbar.classList).toContain("motion-reduce:[--tw-exit-translate-x:0]!");
    expect(toolbar.classList).toContain("motion-reduce:[--tw-exit-translate-y:0]!");
    expect(item.classList).toContain("motion-safe:active:scale-[0.97]");
  });
});
