import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, defineComponent, h, ref } from "vue";
import { renderToString } from "vue/server-renderer";

import { ActionBar, ActionBarClose, ActionBarItem, ActionBarSelection } from ".";

enableAutoUnmount(afterEach);

interface Options {
  onSelect?: (event: MouseEvent) => void;
  onEscape?: (event: KeyboardEvent) => void;
  closeLabel?: string;
}

async function render({ onSelect, onEscape, closeLabel }: Options = {}) {
  const open = ref(true);
  const wrapper = mount(
    defineComponent({
      components: { ActionBar, ActionBarClose, ActionBarItem, ActionBarSelection },
      setup() {
        const rows = ["one", "two"];
        return {
          open,
          rows,
          closeAttrs: closeLabel ? { "aria-label": closeLabel } : {},
          select: (event: MouseEvent) => onSelect?.(event),
          escape: (event: KeyboardEvent) => onEscape?.(event),
        };
      },
      template: `<div>
        <ul><li v-for="row in rows" :key="row"><button :id="row">{{ row }}</button></li></ul>
        <div role="dialog"><button id="in-dialog">Dialog</button></div>
        <ActionBar v-model:open="open" disable-portal @escape-key-down="escape">
          <ActionBarSelection>
            <span>{{ rows.length }} selected</span>
            <ActionBarClose v-bind="closeAttrs" />
          </ActionBarSelection>
          <ActionBarItem @select="select">Delete</ActionBarItem>
        </ActionBar>
      </div>`,
    }),
    { attachTo: document.body },
  );
  await flushPromises();
  return { open, wrapper };
}

const get = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const bar = () => document.querySelector<HTMLElement>('[role="toolbar"]');
const item = () => get('[data-slot="action-bar-item"]');
const close = () => get('[data-slot="action-bar-close"]');

function press(target: HTMLElement, key: string, init: KeyboardEventInit = {}) {
  target.dispatchEvent(
    new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init }),
  );
  return flushPromises();
}

const expectFocus = (selector: string) =>
  vi.waitFor(() => expect(document.activeElement).toBe(get(selector)));

describe("ActionBar", () => {
  it("runs an item, then closes", async () => {
    const onSelect = vi.fn();
    await render({ onSelect });
    item().click();
    await flushPromises();
    expect(onSelect).toHaveBeenCalledOnce();
    expect(bar()).toBeNull();
  });

  it("stays open when select is prevented", async () => {
    await render({ onSelect: (event) => event.preventDefault() });
    item().click();
    await flushPromises();
    expect(bar()).not.toBeNull();
  });

  it("renders on the server without a portal", async () => {
    const app = createSSRApp({
      render: () => h(ActionBar, { open: true, disablePortal: true }),
    });
    expect(await renderToString(app)).toContain('role="toolbar"');
  });

  it("announces the selection", async () => {
    await render();
    await vi.waitFor(() =>
      expect(get("#vueuse-live-announcer-polite").textContent).toBe("2 selected"),
    );
  });

  describe("animation", () => {
    const classes = async (disableAnimation: boolean) => {
      mount(ActionBar, {
        props: { open: true, disablePortal: true, disableAnimation },
        attachTo: document.body,
      });
      await flushPromises();
      return [...bar()!.classList];
    };

    it("has no animation classes with disableAnimation", async () => {
      expect(
        (await classes(true)).filter((name) =>
          ["animat", "transition", "duration", "starting", "fade-"].some((part) =>
            name.includes(part),
          ),
        ),
      ).toEqual([]);
    });

    // CSS does the reduced motion check, so all movement must sit behind `motion-safe:`.
    it("moves only when motion is safe, and always fades", async () => {
      const names = await classes(false);
      const movement = names.filter((name) => name.includes("transform"));
      expect(movement).toHaveLength(3);
      expect(movement.every((name) => name.startsWith("motion-safe:"))).toBe(true);
      expect(names).toEqual(
        expect.arrayContaining([
          "transition-opacity",
          "starting:opacity-0",
          "data-[state=closed]:opacity-0",
        ]),
      );
    });

    // Without keyframes, `Presence` removes the bar before the exit shows.
    it("times the exit for Presence", async () => {
      expect(await classes(false)).toContain("data-[state=closed]:animate-[exit_150ms_step-end]");
    });
  });

  describe("Tab", () => {
    it("enters the toolbar on the close button, as one tab stop", async () => {
      await render();
      bar()!.focus();
      await flushPromises();
      expect(document.activeElement).toBe(close());
      expect(bar()!.querySelectorAll('[data-reka-collection-item][tabindex="0"]')).toHaveLength(1);
    });

    it("reaches the items from the close button with arrow keys", async () => {
      await render();
      close().focus();
      await press(close(), "ArrowRight");
      expect(document.activeElement).toBe(item());
    });

    it("lets you rename the close button", async () => {
      await render({ closeLabel: "Clear selection" });
      expect(close().getAttribute("aria-label")).toBe("Clear selection");
    });
  });

  describe("APG toolbar", () => {
    const Toolbar = (orientation: "horizontal" | "vertical", loop = true) =>
      mount(
        defineComponent({
          components: { ActionBar, ActionBarItem },
          setup: () => ({ orientation, loop }),
          template: `<ActionBar open disable-portal :orientation="orientation" :loop="loop">
            <ActionBarItem>A</ActionBarItem>
            <ActionBarItem disabled>B</ActionBarItem>
            <ActionBarItem>C</ActionBarItem>
            <ActionBarItem>D</ActionBarItem>
          </ActionBar>`,
        }),
        { attachTo: document.body },
      );

    const focused = () => document.activeElement?.textContent?.trim();
    const move = async (key: string) => {
      await press(document.activeElement as HTMLElement, key);
      await new Promise((resolve) => setTimeout(resolve, 10));
      return focused();
    };

    it.each([
      ["horizontal", "ArrowRight", "ArrowLeft"],
      ["vertical", "ArrowDown", "ArrowUp"],
    ] as const)("names a %s bar and moves with its keys", async (orientation, next, previous) => {
      Toolbar(orientation);
      await flushPromises();
      expect(bar()!.getAttribute("aria-label")).toBe("Actions");
      expect(bar()!.getAttribute("aria-orientation")).toBe(orientation);
      bar()!.focus();
      await flushPromises();
      expect(focused()).toBe("A");
      // Skips the disabled button.
      expect(await move(next)).toBe("C");
      expect(await move(previous)).toBe("A");
      expect(await move(previous)).toBe("D");
      expect(await move(next)).toBe("A");
      expect(await move("End")).toBe("D");
      expect(await move("Home")).toBe("A");
    });

    it("stops at the ends without loop", async () => {
      Toolbar("horizontal", false);
      await flushPromises();
      bar()!.focus();
      await flushPromises();
      expect(await move("ArrowLeft")).toBe("A");
    });
  });

  describe("Escape", () => {
    it("closes from anywhere on the page", async () => {
      await render();
      await press(document.body, "Escape");
      expect(bar()).toBeNull();
    });

    it("stays open when escapeKeyDown is prevented", async () => {
      await render({ onEscape: (event) => event.preventDefault() });
      await press(item(), "Escape");
      expect(bar()).not.toBeNull();
    });

    it("leaves Escape to a dialog, a tooltip, and text composition", async () => {
      await render();
      await press(get("#in-dialog"), "Escape");
      await press(item(), "Escape", { isComposing: true });
      item().dataset.state = "delayed-open";
      await press(item(), "Escape");
      expect(bar()).not.toBeNull();
    });
  });

  describe("focus return", () => {
    it("goes back to where it was", async () => {
      await render();
      get("#one").focus();
      item().focus();
      await press(item(), "Escape");
      await expectFocus("#one");
    });

    it("leaves focus alone when you moved on", async () => {
      const { open } = await render();
      get("#one").focus();
      item().focus();
      get("#two").focus();
      open.value = false;
      await flushPromises();
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(document.activeElement).toBe(get("#two"));
    });
  });
});
