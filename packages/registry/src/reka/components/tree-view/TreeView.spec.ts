import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick } from "vue";

import { TreeView, TreeViewItem, TreeViewVirtualizer } from ".";

// jsdom has no ResizeObserver; the scroll area needs it.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

enableAutoUnmount(afterEach);

type Node = { id: string; disabled?: boolean; children?: Node[] };

const items: Node[] = [{ id: "src", children: [{ id: "app" }, { id: "main" }] }, { id: "readme" }];
const getKey = (node: Node) => node.id;

type Options = {
  items?: Node[];
  /** `null` leaves the tree with its own name. */
  label?: string | null;
  onSelect?: (event: CustomEvent) => void;
  /** Keeps the real `TransitionGroup`, which Vue Test Utils stubs, so that rows leave. */
  leave?: boolean;
  /** Leaves the tree to make its own keys. */
  ownKeys?: boolean;
};

async function render(props: Record<string, unknown> = {}, options: Options = {}) {
  const label = options.label === null ? {} : { "aria-label": options.label ?? "Files" };
  const wrapper = mount(
    defineComponent({
      components: { TreeView, TreeViewItem },
      setup: () => ({
        props: { ...label, ...props },
        items: options.items ?? items,
        getKey: options.ownKeys ? undefined : getKey,
        onSelect: options.onSelect ?? (() => {}),
      }),
      template: `<TreeView v-bind="props" :items="items" :get-key="getKey">
        <template #default="{ flattenItems }">
          <TreeViewItem v-for="item in flattenItems" :key="item._id" v-bind="item.bind"
            :disabled="item.value.disabled" @select="onSelect">
            {{ item.value.id }}
          </TreeViewItem>
        </template>
      </TreeView>`,
    }),
    {
      attachTo: document.body,
      global: options.leave ? { stubs: { "transition-group": false } } : {},
    },
  );
  await nextTick();
  const rows = () => wrapper.findAll("[data-slot=tree-view-item]");
  const names = () => rows().map((row) => row.text());
  const element = (name: string) =>
    rows().find((row) => row.text() === name)!.element as HTMLElement;
  return { wrapper, rows, names, element };
}

/** The ids of the last selection that the tree sent. */
const selected = (update: ReturnType<typeof vi.fn>) =>
  (update.mock.lastCall?.[0] as Node[] | undefined)?.map(getKey);

/** jsdom has no `animate`. This one never ends, so a leaving row stays on screen. */
function mockAnimate() {
  const animate = vi.fn((_frames: Keyframe[]) => ({}) as Animation);
  Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, value: animate });
  return animate;
}

afterEach(() => {
  Reflect.deleteProperty(HTMLElement.prototype, "animate");
  Reflect.deleteProperty(window, "matchMedia");
});

describe("TreeView", () => {
  it("names the tree and marks only parents as expandable", async () => {
    const { wrapper, rows } = await render();
    expect(wrapper.find("[role=tree]").attributes("aria-label")).toBe("Files");
    expect(rows().map((row) => row.attributes("aria-expanded"))).toEqual(["false", undefined]);
    expect(rows()[1]!.find("[data-slot=tree-view-item-chevron]").exists()).toBe(false);
  });

  it("opens and closes a branch with the arrow keys", async () => {
    const { rows, names } = await render();
    await rows()[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(names()).toEqual(["src", "app", "main", "readme"]);
    expect(rows()[1]!.attributes("aria-level")).toBe("2");
    await rows()[0]!.trigger("keydown", { key: "ArrowLeft" });
    expect(names()).toEqual(["src", "readme"]);
  });

  it("shows a partly selected parent with propagate and bubble select", async () => {
    const { rows } = await render({
      multiple: true,
      propagateSelect: true,
      bubbleSelect: true,
      defaultExpanded: ["src"],
    });
    await rows()[1]!.trigger("click");
    expect(rows()[1]!.attributes("aria-selected")).toBe("true");
    const mark = rows()[0]!.find("[data-slot=tree-view-item-indicator] svg");
    expect(mark.classes().join(" ")).toContain("minus");
    expect(rows()[0]!.attributes("aria-checked")).toBe("mixed");
  });

  it("animates only the rows that a user opens", async () => {
    const { rows } = await render();
    expect(rows()[1]!.classes()).not.toContain("starting:opacity-0");
    await rows()[0]!.trigger("keydown", { key: "ArrowRight" });
    const added = rows()[1]!.classes();
    expect(added).toContain("starting:opacity-0");
    // jsdom has no media queries, so check that all movement is behind `motion-safe:`.
    const movement = added.filter((name) => name.includes("translate-y") || name.includes("blur"));
    expect(movement.every((name) => name.startsWith("motion-safe:"))).toBe(true);
  });

  it("has no animation with disableAnimation", async () => {
    const { rows } = await render({ disableAnimation: true });
    await rows()[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(rows()[1]!.classes()).not.toContain("starting:opacity-0");
    const chevron = rows()[0]!.find("[data-slot=tree-view-item-chevron]").classes();
    expect(chevron.filter((name) => name.includes("transition"))).toEqual([]);
  });

  it("opens all folders of a level with *, but not a disabled one", async () => {
    const folder = (id: string, disabled?: boolean) => ({
      id,
      disabled,
      children: [{ id: `${id}-file` }],
    });
    const { rows, names } = await render(
      {},
      { items: [folder("a"), folder("b"), folder("c", true)] },
    );
    await rows()[0]!.trigger("keydown", { key: "*" });
    expect(names()).toEqual(["a", "a-file", "b", "b-file", "c"]);
  });

  it("gives items with no id a key of their own", async () => {
    const folder = () => ({ children: [{}] }) as unknown as Node;
    const { rows } = await render({}, { items: [folder(), folder()], ownKeys: true });
    await rows()[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(rows().map((row) => row.attributes("aria-expanded"))).toEqual([
      "true",
      undefined,
      "false",
    ]);
  });

  it("has a default name that aria-label overrides", async () => {
    const unnamed = await render({}, { label: null });
    expect(unnamed.wrapper.find("[role=tree]").attributes("aria-label")).toBe("Tree");
    const named = await render({}, { label: "Project" });
    expect(named.wrapper.find("[role=tree]").attributes("aria-label")).toBe("Project");
  });

  it.each([
    [false, "-1"],
    [true, "0"],
  ])("sets the viewport tab stop when disabled is %s", async (disabled, tabindex) => {
    const { wrapper } = await render({ disabled });
    const viewport = wrapper.find("[data-reka-scroll-area-viewport]");
    expect(viewport.attributes("tabindex")).toBe(tabindex);
  });
});

describe("TreeView selection keys", () => {
  const press = { ctrlA: { key: "a", ctrlKey: true }, shiftSpace: { key: " ", shiftKey: true } };

  it("selects all with Ctrl + A and asks for the rows in a closed folder", async () => {
    const update = vi.fn();
    const asked: string[] = [];
    const { rows } = await render(
      { multiple: true, "onUpdate:modelValue": update },
      { onSelect: (event) => asked.push(event.detail.value.id) },
    );
    await rows()[0]!.trigger("keydown", press.ctrlA);
    expect(asked).toEqual(["src", "app", "main", "readme"]);
    expect(selected(update)).toEqual(["src", "app", "main", "readme"]);
  });

  it("clears with a second Ctrl + A when one row is stopped", async () => {
    const update = vi.fn();
    const { rows } = await render(
      { multiple: true, "onUpdate:modelValue": update },
      {
        onSelect: (event) => {
          if (event.detail.value.id === "readme") event.preventDefault();
        },
      },
    );
    await rows()[0]!.trigger("keydown", press.ctrlA);
    expect(selected(update)).toEqual(["src", "app", "main"]);
    await rows()[0]!.trigger("keydown", press.ctrlA);
    expect(selected(update)).toEqual([]);
  });

  it("toggles the next row with Shift + ArrowDown and sends select for it", async () => {
    const update = vi.fn();
    const onSelect = vi.fn();
    const { rows } = await render({ multiple: true, "onUpdate:modelValue": update }, { onSelect });
    await rows()[0]!.trigger("keydown", { key: "ArrowDown", shiftKey: true });
    expect(onSelect.mock.lastCall![0].detail.value.id).toBe("readme");
    expect(selected(update)).toEqual(["readme"]);
  });

  it.each([
    ["Ctrl + A", press.ctrlA],
    ["Shift + ArrowDown", { key: "ArrowDown", shiftKey: true }],
    ["Shift + Space", press.shiftSpace],
    ["Ctrl + Shift + End", { key: "End", ctrlKey: true, shiftKey: true }],
  ])("lets preventDefault() in select stop %s", async (_name, key) => {
    const update = vi.fn();
    const onSelect = vi.fn((event: CustomEvent) => event.preventDefault());
    const { rows } = await render({ multiple: true, "onUpdate:modelValue": update }, { onSelect });
    await rows()[0]!.trigger("keydown", key);
    expect(onSelect).toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
  });

  it("selects from the last selected row with Shift + Space", async () => {
    const update = vi.fn();
    const { rows } = await render({
      multiple: true,
      defaultExpanded: ["src"],
      "onUpdate:modelValue": update,
    });
    await rows()[1]!.trigger("click");
    await rows()[3]!.trigger("keydown", press.shiftSpace);
    expect(selected(update)).toEqual(["app", "main", "readme"]);
    // The focused row is not toggled off again.
    await rows()[3]!.trigger("keydown", press.shiftSpace);
    expect(selected(update)).toEqual(["app", "main", "readme"]);
  });

  it.each([
    ["End", "a", "c"],
    ["Home", "c", "a"],
  ])("selects to the edge and moves there with Ctrl + Shift + %s", async (key, from, to) => {
    const update = vi.fn();
    const { element, wrapper } = await render(
      { multiple: true, "onUpdate:modelValue": update },
      { items: [{ id: "a" }, { id: "b", disabled: true }, { id: "c" }] },
    );
    element(from).focus();
    const row = wrapper.findAll("[data-slot=tree-view-item]").find((r) => r.text() === from)!;
    await row.trigger("keydown", { key, ctrlKey: true, shiftKey: true });
    expect(selected(update)).toEqual(["a", "c"]);
    expect(document.activeElement).toBe(element(to));
  });

  it("has no range keys without multiple", async () => {
    const update = vi.fn();
    const { rows } = await render({ "onUpdate:modelValue": update });
    await rows()[0]!.trigger("keydown", press.ctrlA);
    await rows()[0]!.trigger("keydown", { key: "End", ctrlKey: true, shiftKey: true });
    expect(update).not.toHaveBeenCalled();
  });
});

describe("TreeView row motion", () => {
  const open = { key: "ArrowRight" };
  const close = { key: "ArrowLeft" };

  it("starts a leave from the current opacity", async () => {
    const animate = mockAnimate();
    const { rows, element } = await render({}, { leave: true });
    await rows()[0]!.trigger("keydown", open);
    const app = element("app");
    app.style.opacity = "0.5";
    await rows()[0]!.trigger("keydown", close);
    const call = animate.mock.contexts.indexOf(app);
    expect(animate.mock.calls[call]![0][0]).toMatchObject({ opacity: "0.5" });
    expect(app.inert).toBe(true);
  });

  it("goes back from where it is when a row opens again while it leaves", async () => {
    const animate = mockAnimate();
    const { rows, element } = await render({}, { leave: true });
    await rows()[0]!.trigger("keydown", open);
    const leaving = element("app");
    await rows()[0]!.trigger("keydown", close);
    leaving.style.opacity = "0.4";
    animate.mockClear();
    await rows()[0]!.trigger("keydown", open);
    const app = rows().find((row) => row.text() === "app" && !(row.element as HTMLElement).inert)!;
    expect(app.classes()).not.toContain("starting:opacity-0");
    const call = animate.mock.contexts.indexOf(app.element);
    expect(animate.mock.calls[call]![0][0]).toMatchObject({ opacity: "0.4" });
  });

  it("has no motion for more than 30 rows at once", async () => {
    const animate = mockAnimate();
    const children = Array.from({ length: 31 }, (_, index) => ({ id: `file-${index}` }));
    const { rows } = await render({}, { items: [{ id: "src", children }], leave: true });
    await rows()[0]!.trigger("keydown", open);
    expect(rows()).toHaveLength(32);
    expect(rows()[1]!.classes()).not.toContain("starting:opacity-0");
    await rows()[0]!.trigger("keydown", close);
    expect(rows()).toHaveLength(1);
    expect(animate).not.toHaveBeenCalled();
  });

  it.each(["disableAnimation", "reduced motion"])("removes rows at once with %s", async (mode) => {
    const animate = mockAnimate();
    if (mode === "reduced motion") {
      Object.defineProperty(window, "matchMedia", {
        configurable: true,
        value: (query: string) => ({
          matches: query.includes("reduce"),
          addEventListener() {},
          removeEventListener() {},
        }),
      });
    }
    const { rows, names } = await render(
      { disableAnimation: mode === "disableAnimation" },
      { leave: true },
    );
    await rows()[0]!.trigger("keydown", open);
    await rows()[0]!.trigger("keydown", close);
    expect(names()).toEqual(["src", "readme"]);
    expect(animate).not.toHaveBeenCalled();
  });
});

describe("TreeViewVirtualizer", () => {
  it("makes the virtualizer the only child of the scroll viewport", async () => {
    const wrapper = mount(
      defineComponent({
        components: { TreeView, TreeViewItem, TreeViewVirtualizer },
        setup: () => ({ items, getKey }),
        template: `<TreeView :items="items" :get-key="getKey">
          <TreeViewVirtualizer v-slot="{ item }">
            <TreeViewItem v-bind="item.bind">{{ item.value.id }}</TreeViewItem>
          </TreeViewVirtualizer>
        </TreeView>`,
      }),
      { attachTo: document.body },
    );
    await nextTick();
    const virtualizer = wrapper.find("[data-reka-virtualizer]").element;
    const viewport = virtualizer.parentElement!;
    expect(viewport.hasAttribute("data-reka-scroll-area-viewport")).toBe(true);
    expect(viewport.children).toHaveLength(1);
    expect(viewport.getAttribute("tabindex")).toBe("-1");
  });
});
