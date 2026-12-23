import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, defineComponent, h, nextTick, ref } from "vue";
import { renderToString } from "vue/server-renderer";

import { MarqueeSelect, MarqueeSelectContent, MarqueeSelectItem } from ".";
import {
  ActionBar,
  ActionBarClose,
  ActionBarGroup,
  ActionBarItem,
  ActionBarSelection,
  ActionBarSeparator,
} from "../action-bar";
import ActionBarDemo from "./examples/action-bar.vue";

// jsdom has no layout, so the box itself is replaced: the tests send its events by hand.
const viselect = vi.hoisted(() => {
  type Handler = (payload: unknown) => unknown;
  class FakeSelectionArea {
    static instances: FakeSelectionArea[] = [];
    handlers: Record<string, Handler> = {};
    box = document.createElement("div");
    canceled = false;
    constructor() {
      FakeSelectionArea.instances.push(this);
    }
    on(name: string, handler: Handler) {
      this.handlers[name] = handler;
    }
    getSelectionArea() {
      return this.box;
    }
    clearSelection() {}
    cancel() {
      this.canceled = true;
    }
    destroy() {}
  }
  return { FakeSelectionArea };
});
vi.mock("@viselect/vanilla", () => ({ default: viselect.FakeSelectionArea }));

vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);
Element.prototype.scrollIntoView = () => {};

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  viselect.FakeSelectionArea.instances.length = 0;
});

const template = `<MarqueeSelect
  v-bind="bound"
  v-model="value"
  @invalid="invalid"
  @marquee-end="end"
>
  <MarqueeSelectContent>
    <MarqueeSelectItem v-for="item in list" :key="item" :value="item">
      {{ item }}
    </MarqueeSelectItem>
  </MarqueeSelectContent>
</MarqueeSelect>`;

async function render(initial: string[] = [], bound: Record<string, unknown> = {}) {
  const value = ref(initial);
  const list = ref(["a", "b", "c"]);
  const invalid = vi.fn();
  const end = vi.fn();
  const wrapper = mount(
    defineComponent({
      components: { MarqueeSelect, MarqueeSelectContent, MarqueeSelectItem },
      setup: () => ({ value, list, bound, invalid, end }),
      template,
    }),
    { attachTo: document.body },
  );
  wrappers.push(wrapper);
  await flushPromises();
  const items = () => wrapper.findAll("[data-slot=marquee-select-item]");
  const element = (index: number) => items()[index]!.element as HTMLElement;
  const content = () => wrapper.find("[data-slot=marquee-select-content]");
  return { wrapper, value, list, invalid, end, items, element, content };
}

/** Presses on `target` and, when a box may start there, starts it. */
function startBox(target: Element, keys: { shiftKey?: boolean; ctrlKey?: boolean } = {}) {
  const box = viselect.FakeSelectionArea.instances.at(-1)!;
  const event = {
    target,
    shiftKey: false,
    ctrlKey: false,
    metaKey: false,
    preventDefault: () => {},
    ...keys,
  };
  const allowed = box.handlers.beforestart!({ event }) !== false;
  if (allowed) box.handlers.start!({ event });
  return {
    box,
    allowed,
    move: (selected: Element[]) => box.handlers.move!({ event: null, store: { selected } }),
    stop: (selected: Element[]) => box.handlers.stop!({ event: null, store: { selected } }),
  };
}

const press = (key: string, init: KeyboardEventInit = {}) =>
  window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, ...init }));

// The highlight moves a frame after the value.
const frame = () => new Promise((resolve) => setTimeout(resolve, 50));

describe("MarqueeSelect", () => {
  it("selects only the clicked item", async () => {
    const { value, items } = await render(["a"]);
    await items()[1]!.trigger("click");
    expect(value.value).toEqual(["b"]);
  });

  it("toggles with Ctrl and selects a range with Shift", async () => {
    const { value, items } = await render();
    await items()[0]!.trigger("click");
    await items()[2]!.trigger("click", { ctrlKey: true });
    expect(value.value).toEqual(["a", "c"]);
    await items()[1]!.trigger("click", { shiftKey: true });
    expect(value.value).toEqual(["b", "c"]);
  });

  it("keeps the focus on the item of a Ctrl click", async () => {
    const { items, element } = await render();
    await items()[0]!.trigger("click");
    element(0).focus();
    await items()[2]!.trigger("click", { ctrlKey: true });
    await frame();
    expect(document.activeElement).toBe(element(2));
  });

  it("adds and removes an item with a tap", async () => {
    const { value, element } = await render(["a"]);
    const tap = async (index: number) => {
      const event = new MouseEvent("click", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "pointerType", { value: "touch" });
      element(index).dispatchEvent(event);
      await flushPromises();
    };
    await tap(1);
    expect(value.value).toEqual(["a", "b"]);
    await tap(0);
    expect(value.value).toEqual(["b"]);
  });

  it("takes the clicked item when the start of the range is gone", async () => {
    const { value, list, items } = await render();
    await items()[0]!.trigger("click");
    list.value = ["b", "c"];
    await flushPromises();
    await items()[1]!.trigger("click", { shiftKey: true });
    expect(value.value).toEqual(["c"]);
  });

  it("blocks a Ctrl click over max and emits invalid", async () => {
    const { value, invalid, items } = await render([], { max: 1 });
    await items()[0]!.trigger("click");
    await items()[1]!.trigger("click", { ctrlKey: true });
    expect(value.value).toEqual(["a"]);
    expect(invalid).toHaveBeenCalledWith("b");
  });

  it("clears on Escape and on a click on empty space", async () => {
    const { value, items, content } = await render(["a", "b"]);
    await items()[0]!.trigger("keydown", { key: "Escape" });
    expect(value.value).toEqual([]);
    value.value = ["c"];
    await nextTick();
    await content().trigger("click");
    expect(value.value).toEqual([]);
  });

  it("keeps the selection of a disabled list on Escape", async () => {
    const { value, items } = await render(["a"], { disabled: true });
    await items()[0]!.trigger("keydown", { key: "Escape" });
    expect(value.value).toEqual(["a"]);
  });

  it("is not a Tab stop on its scroll viewport", async () => {
    const { wrapper } = await render();
    const viewport = wrapper.find("[data-slot=scroll-area-viewport]");
    expect(viewport.attributes("tabindex")).toBe("-1");
  });

  it("gives every item a 44px touch target", async () => {
    const { items } = await render();
    expect(items()[0]!.classes()).toContain("pointer-coarse:min-h-11");
  });

  it("announces the count once the selection settles", async () => {
    const { items } = await render([], { announcement: (count: number) => `${count} picked` });
    await items()[0]!.trigger("click");
    await vi.waitFor(
      () =>
        expect(document.getElementById("vueuse-live-announcer-polite")?.textContent).toBe(
          "1 picked",
        ),
      { timeout: 2000 },
    );
  });

  it("renders on the server with the selection", async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          h(MarqueeSelect, { modelValue: ["a"] }, () =>
            h(MarqueeSelectContent, null, () => h(MarqueeSelectItem, { value: "a" }, () => "a")),
          ),
      }),
    );
    expect(html).toContain('role="listbox"');
    expect(html).toContain('aria-selected="true"');
  });
});

describe("MarqueeSelect box", () => {
  it("selects what the box covers and gives back what it leaves", async () => {
    const { value, end, element, content } = await render(["a"]);
    const drag = startBox(content().element);
    drag.move([element(1), element(2)]);
    await nextTick();
    expect(value.value).toEqual(["b", "c"]);
    drag.move([element(1)]);
    await nextTick();
    expect(value.value).toEqual(["b"]);
    drag.stop([element(1)]);
    expect(end).toHaveBeenCalledWith({ canceled: false });
  });

  it("toggles with Ctrl and adds with Shift, also pressed during the drag", async () => {
    const { value, element, content } = await render(["a"]);
    const toggled = startBox(content().element, { ctrlKey: true });
    toggled.move([element(0), element(1)]);
    await nextTick();
    expect(value.value).toEqual(["b"]);
    toggled.stop([element(0), element(1)]);
    await nextTick();

    const added = startBox(content().element);
    added.move([element(2)]);
    await nextTick();
    expect(value.value).toEqual(["c"]);
    press("Shift", { shiftKey: true });
    await nextTick();
    expect(value.value).toEqual(["b", "c"]);
    added.stop([element(2)]);
  });

  it("does not start on an item, a disabled list, or a single selection", async () => {
    const list = await render();
    expect(startBox(list.element(0)).allowed).toBe(false);
    const disabled = await render([], { disabled: true });
    expect(startBox(disabled.content().element).allowed).toBe(false);
    const single = await render([], { multiple: false });
    expect(startBox(single.content().element).allowed).toBe(false);
  });

  it("emits invalid once while the box is over max", async () => {
    const { value, invalid, element, content } = await render([], { max: 1 });
    const drag = startBox(content().element);
    drag.move([element(0), element(1)]);
    drag.move([element(0), element(1), element(2)]);
    expect(value.value).toEqual([]);
    expect(invalid).toHaveBeenCalledTimes(1);
    drag.stop([element(0)]);
  });

  it("brings back the selection and the focus on Escape", async () => {
    const { value, end, element, content } = await render(["a"]);
    element(0).focus();
    const drag = startBox(content().element);
    drag.move([element(1)]);
    press("Escape");
    expect(drag.box.canceled).toBe(true);
    expect(value.value).toEqual(["a"]);
    expect(end).toHaveBeenCalledWith({ canceled: true });
    await frame();
    expect(document.activeElement).toBe(element(0));
  });

  it("gives the focus back after a drag that covers nothing", async () => {
    const { element, content } = await render();
    element(1).focus();
    const drag = startBox(content().element);
    expect(document.activeElement).not.toBe(element(1));
    drag.stop([]);
    await frame();
    expect(document.activeElement).toBe(element(1));
  });

  it("fades the box in only for people who allow motion", async () => {
    const { content } = await render();
    const { box } = startBox(content().element);
    expect(box.box.className).toContain("motion-safe:fade-in-0");
    expect(box.box.className).not.toContain("duration-");
  });

  it("turns the box fade off with disableAnimation and keeps the item feedback", async () => {
    const { items, content } = await render([], { disableAnimation: true });
    const { box } = startBox(content().element);
    expect(box.box.className).not.toContain("animate-in");
    expect(items()[0]!.attributes("class")).toContain("motion-safe:transition-");
  });
});

describe("MarqueeSelect action bar demo", () => {
  async function removeSelected(select: number) {
    const wrapper = mount(ActionBarDemo, {
      attachTo: document.body,
      props: { disableAnimation: true },
      global: {
        components: {
          MarqueeSelect,
          MarqueeSelectContent,
          MarqueeSelectItem,
          ActionBar,
          ActionBarClose,
          ActionBarGroup,
          ActionBarItem,
          ActionBarSelection,
          ActionBarSeparator,
        },
      },
    });
    wrappers.push(wrapper);
    await flushPromises();
    const options = wrapper.findAll("[role=option]");
    await Promise.all(
      options.slice(0, select).map((option) => option.trigger("click", { ctrlKey: true })),
    );
    await frame();
    document.querySelector<HTMLElement>("[data-slot=action-bar-item]")!.click();
    await frame();
    return wrapper;
  }

  it("moves the focus to the first photo after Delete", async () => {
    const wrapper = await removeSelected(1);
    expect(document.activeElement).toBe(wrapper.find("[role=option]").element);
  });

  it("moves the focus to the list when no photo is left", async () => {
    const wrapper = await removeSelected(9);
    expect(wrapper.findAll("[role=option]")).toHaveLength(0);
    expect(document.activeElement).toBe(wrapper.find("[role=listbox]").element);
  });
});
