import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import { JsonTreeView } from ".";
import LinksDemo from "./examples/links.vue";
import { branchIds, jsonPreview, toJsonNodes } from "./toJsonNodes";

// jsdom has no ResizeObserver; the scroll area needs it.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

// jsdom applies no media queries. Set this before a mount to prefer reduced motion.
let reducedMotion = false;
vi.stubGlobal("matchMedia", (query: string) => ({
  matches: reducedMotion && query.includes("reduce"),
  media: query,
  addEventListener() {},
  removeEventListener() {},
}));

enableAutoUnmount(afterEach);
afterEach(() => {
  reducedMotion = false;
  Reflect.deleteProperty(HTMLElement.prototype, "animate");
});

const options = {
  collapseStringsAfterLength: 5,
  groupArraysAfterLength: 2,
  maxPreviewItems: 3,
  showNonenumerable: true,
};

const text = (value: unknown) =>
  jsonPreview(toJsonNodes(value, options), options)
    .map((part) => part.text)
    .join("");

async function render(props: Record<string, unknown>, stubs: Record<string, boolean> = {}) {
  const wrapper = mount(JsonTreeView, {
    props: { data: { user: { name: "Ada" } }, ...props },
    attachTo: document.body,
    global: { stubs },
  });
  await nextTick();
  const rows = () => wrapper.findAll("[data-slot=tree-view-item]");
  return { wrapper, rows };
}

describe("toJsonNodes", () => {
  it("previews maps, sets and long strings", () => {
    expect(text(new Map([["a", 1]]))).toBe('Map(1) {"a" => 1}');
    expect(text(new Set([1, 2, 3, 4]))).toBe("Set(4) {1, 2, 3, …}");
    expect(text({ id: "abcdefgh" })).toBe('{id: "abcde…"}');
  });

  it("marks only a value inside itself as circular", () => {
    const shared = { a: 1 };
    const data: Record<string, unknown> = { one: shared, two: shared };
    data.self = data;
    const { children } = toJsonNodes(data, options);
    expect(children!.map((child) => child.type)).toEqual(["object", "object", "circular"]);
  });

  it("reads the class name from the prototype, not from a constructor key", () => {
    expect(text({ a: { constructor: { name: "x" } } })).toBe("{a: {…}}");
    expect(text({ constructor: { name: "x" } })).toBe("{constructor: {…}}");
  });

  it("previews a date in a parent as ISO text, which has no time zone", () => {
    expect(text({ at: new Date(0) })).toBe("{at: 1970-01-01T00:00:00.000Z}");
    expect(text([new Date("nope")])).toBe("(1) [Invalid Date]");
  });

  it("splits a long array into groups", () => {
    const { children } = toJsonNodes([1, 2, 3], options);
    expect(children!.map((child) => child.key)).toEqual(["[0…1]", "[2…2]", "length"]);
  });

  it("opens to a depth, with ids that a key cannot break", () => {
    const root = toJsonNodes({ "a/b": { c: {} } }, options);
    expect(branchIds(root, 2)).toEqual(["$", "$/a%2Fb"]);
  });
});

describe("JsonTreeView", () => {
  it("opens the first level by default, and more with defaultExpandedDepth", async () => {
    expect((await render({})).rows()).toHaveLength(2);
    expect((await render({ defaultExpandedDepth: 2 })).rows()).toHaveLength(3);
  });

  it("selects a row only when selectable", async () => {
    const viewer = await render({});
    await viewer.rows()[0]!.trigger("click");
    expect(viewer.wrapper.emitted("update:modelValue")).toBeUndefined();

    const picker = await render({ selectable: true });
    await picker.rows()[0]!.trigger("click");
    expect(picker.wrapper.emitted("update:modelValue")).toHaveLength(1);
  });

  it("quotes keys, and names the tree", async () => {
    const { wrapper, rows } = await render({ quotesOnKeys: true });
    expect(rows()[1]!.text()).toContain('"user"');
    expect(wrapper.find("[role=tree]").attributes("aria-label")).toBe("JSON");
  });

  it("shows an empty key", async () => {
    const { rows } = await render({ data: { "": 1 }, quotesOnKeys: true });
    expect(rows()[0]!.find("[data-slot=json-tree-view-key]").exists()).toBe(false);
    expect(rows()[1]!.find("[data-slot=json-tree-view-key]").text()).toBe('""');
  });

  it("selects nothing with Ctrl+A or Shift+Arrow when multiple but not selectable", async () => {
    const viewer = await render({ multiple: true });
    await viewer.rows()[0]!.trigger("keydown", { key: "a", ctrlKey: true });
    await viewer.rows()[0]!.trigger("keydown", { key: "ArrowDown", shiftKey: true });
    await flushPromises();
    expect(viewer.wrapper.emitted("update:modelValue")).toBeUndefined();
    expect(viewer.wrapper.find("[role=tree]").attributes("aria-multiselectable")).toBeUndefined();

    const picker = await render({ multiple: true, selectable: true });
    await picker.rows()[0]!.trigger("keydown", { key: "a", ctrlKey: true });
    expect(picker.wrapper.emitted("update:modelValue")).toHaveLength(1);
  });

  it.each(["Enter", " "])("opens and closes with %j, and selects nothing", async (key) => {
    const { wrapper, rows } = await render({});
    await rows()[1]!.trigger("keydown", { key });
    await flushPromises();
    expect(rows()[1]!.attributes("aria-expanded")).toBe("true");
    await rows()[1]!.trigger("keydown", { key });
    await flushPromises();
    expect(rows()[1]!.attributes("aria-expanded")).toBe("false");
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
  });

  it.each(["Enter", " "])("selects with %j when selectable, and does not open", async (key) => {
    const { wrapper, rows } = await render({ selectable: true });
    await rows()[1]!.trigger("keydown", { key });
    await flushPromises();
    expect(wrapper.emitted("update:modelValue")).toHaveLength(1);
    expect(rows()[1]!.attributes("aria-expanded")).toBe("false");
  });

  it("finds a quoted key by typing its first letter", async () => {
    const { rows } = await render({ quotesOnKeys: true });
    (rows()[0]!.element as HTMLElement).focus();
    await rows()[0]!.trigger("keydown", { key: "u" });
    expect(document.activeElement).toBe(rows()[1]!.element);
  });

  it("keeps the closed chevron of a left-to-right tree on a right-to-left page", async () => {
    const reset = "[&[aria-expanded=false]>[data-slot=tree-view-item-chevron]]:rotate-0";
    expect((await render({})).rows()[0]!.classes()).toContain(reset);
    expect((await render({ dir: "rtl" })).rows()[0]!.classes()).not.toContain(reset);
  });

  it("renders a date the same on the server", async () => {
    const html = await renderToString(createSSRApp(JsonTreeView, { data: { at: new Date(0) } }));
    expect(html).toContain("{at: 1970-01-01T00:00:00.000Z}");
  });
});

describe("JsonTreeView motion", () => {
  it.each([false, true])("passes disableAnimation=%s to the rows", async (disableAnimation) => {
    const { rows } = await render({ disableAnimation });
    await rows()[1]!.trigger("keydown", { key: "ArrowRight" });
    expect(rows()[2]!.classes().includes("starting:opacity-0")).toBe(!disableAnimation);
    const chevron = rows()[1]!.find("[data-slot=tree-view-item-chevron]").classes();
    expect(chevron.some((name) => name.includes("transition"))).toBe(!disableAnimation);
  });

  it.each([
    { name: "animates a closed row out", disableAnimation: false, reduced: false, kept: true },
    { name: "removes it with disableAnimation", disableAnimation: true, reduced: false },
    { name: "removes it with reduced motion", disableAnimation: false, reduced: true },
  ])("$name", async ({ disableAnimation, reduced, kept = false }) => {
    reducedMotion = reduced;
    // jsdom has no `animate`. This one never finishes, so an animated row stays.
    const animate = vi.fn(() => ({}));
    Object.defineProperty(HTMLElement.prototype, "animate", { value: animate, configurable: true });
    // Test utils stubs `TransitionGroup`, which would skip the leave hook.
    const { rows } = await render({ disableAnimation }, { "transition-group": false });
    await rows()[0]!.trigger("keydown", { key: "ArrowLeft" });
    await flushPromises();
    expect(animate).toHaveBeenCalledTimes(kept ? 1 : 0);
    expect(rows()).toHaveLength(kept ? 2 : 1);
  });
});

describe("links demo", () => {
  it("keeps the keys of a focused link away from the tree", async () => {
    const wrapper = mount(LinksDemo, { attachTo: document.body });
    await nextTick();
    const rows = () => wrapper.findAll("[data-slot=tree-view-item]");
    const link = rows()[1]!.find("a");
    // A native tab stop, in DOM order after its row.
    expect(link.attributes("tabindex")).toBeUndefined();

    const reached = vi.fn();
    wrapper.find("[role=tree]").element.addEventListener("keydown", reached);
    (link.element as HTMLElement).focus();
    const count = rows().length;
    const keys = ["Enter", " ", "ArrowDown", "ArrowLeft", "h"];
    await Promise.all(keys.map((key) => link.trigger("keydown", { key })));
    await flushPromises();
    expect(reached).not.toHaveBeenCalled();
    expect(rows()).toHaveLength(count);
    expect(document.activeElement).toBe(link.element);
  });
});
