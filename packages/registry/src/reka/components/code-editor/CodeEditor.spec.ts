import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";

import CodeEditor from "./CodeEditor.vue";

enableAutoUnmount(afterEach);
afterEach(() => {
  Reflect.deleteProperty(document, "execCommand");
});

function editor(modelValue: string, props: Record<string, unknown> = {}) {
  const wrapper = mount(CodeEditor, { props: { modelValue, ...props }, attachTo: document.body });
  const field = wrapper.get("textarea");
  const last = () => wrapper.emitted("update:modelValue")?.at(-1)?.[0];
  /** Sends a key, and tells whether the editor took it over. */
  const press = (key: string, init: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent("keydown", { key, cancelable: true, ...init });
    field.element.dispatchEvent(event);
    return event.defaultPrevented;
  };
  const select = (start: number, end = start) => field.element.setSelectionRange(start, end);
  const selection = () => [field.element.selectionStart, field.element.selectionEnd];
  return { wrapper, field, last, press, select, selection };
}

describe("CodeEditor", () => {
  it("shows the code, and names the field from the title", () => {
    const { wrapper, field } = editor("const a = 1;", { title: "main.ts" });

    expect(field.element.value).toBe("const a = 1;");
    expect(field.attributes("aria-label")).toBe("main.ts");
    expect(wrapper.get('[data-slot="code-editor-highlight"]').text()).toContain("const a = 1;");
  });

  it("indents and removes the indent with Tab", async () => {
    const { field, last } = editor("a\nb");
    field.element.setSelectionRange(0, 3);
    await field.trigger("keydown", { key: "Tab" });
    expect(last()).toBe("  a\n  b");

    await field.trigger("keydown", { key: "Tab", shiftKey: true });
    expect(last()).toBe("a\nb");
  });

  it("leaves Tab alone after Escape, and in a readonly editor", async () => {
    const free = editor("a");
    await free.field.trigger("keydown", { key: "Escape" });
    await free.field.trigger("keydown", { key: "Tab" });
    expect(free.last()).toBeUndefined();

    const fixed = editor("a", { readonly: true });
    await fixed.field.trigger("keydown", { key: "Tab" });
    expect(fixed.last()).toBeUndefined();
  });

  it("holds back the first Escape only, until the field loses focus", async () => {
    const { field, press } = editor("a");

    expect(press("Escape")).toBe(true);
    expect(press("Escape")).toBe(false);
    await field.trigger("blur");
    expect(press("Escape")).toBe(true);
  });

  it("keeps the indent on Enter", async () => {
    const { field, last } = editor("  a");
    field.element.setSelectionRange(3, 3);
    await field.trigger("keydown", { key: "Enter" });
    expect(last()).toBe("  a\n  ");
  });

  it("hides the header with no title and no copy button", () => {
    const { wrapper } = editor("a", { copyable: false });
    expect(wrapper.find('[data-slot="code-block-header"]').exists()).toBe(false);
  });

  it("leaves a line alone when the selection ends at its start", () => {
    const { last, press, select, selection } = editor("a\nb");
    select(0, 2);
    press("Tab");

    expect(last()).toBe("  a\nb");
    expect(selection()).toEqual([0, 3]);
  });

  it("indents an empty first line with the rest of the selection", () => {
    const { last, press, select } = editor("\nb");
    select(0, 2);
    press("Tab");

    expect(last()).toBe("  \n  b");
  });

  it("keeps the changed lines selected", () => {
    const { last, press, select, selection } = editor("a\nb");
    select(0, 3);
    press("Tab");

    expect(last()).toBe("  a\n  b");
    expect(selection()).toEqual([0, 7]);
  });

  it("adds `tabSize` spaces at the caret", () => {
    const { last, press, select, selection } = editor("ab", { tabSize: 4 });
    select(1);
    press("Tab");

    expect(last()).toBe("a    b");
    expect(selection()).toEqual([5, 5]);
  });

  it("outdents the caret's line, and keeps the caret on its character", () => {
    const { last, press, select, selection } = editor("  ab");
    select(3);
    press("Tab", { shiftKey: true });

    expect(last()).toBe("ab");
    expect(selection()).toEqual([1, 1]);
  });

  it("takes Shift+Tab with nothing to remove, and changes nothing", () => {
    const { last, press } = editor("a");

    expect(press("Tab", { shiftKey: true })).toBe(true);
    expect(last()).toBeUndefined();
  });

  it("frees Shift+Tab after Escape, once", () => {
    const { last, press } = editor("  a");
    press("Escape");
    press("Shift", { shiftKey: true });

    expect(press("Tab", { shiftKey: true })).toBe(false);
    expect(last()).toBeUndefined();
    expect(press("Tab", { shiftKey: true })).toBe(true);
    expect(last()).toBe("a");
  });

  it("leaves shortcuts, composition and a readonly editor's keys to the browser", () => {
    const free = editor("a");
    expect(free.press("Tab", { ctrlKey: true })).toBe(false);
    expect(free.press("Enter", { metaKey: true })).toBe(false);
    expect(free.press("Tab", { altKey: true })).toBe(false);
    expect(free.press("Enter", { isComposing: true })).toBe(false);
    expect(free.last()).toBeUndefined();

    const fixed = editor("a", { readonly: true });
    expect(fixed.press("Escape")).toBe(false);
    expect(fixed.press("Enter")).toBe(false);
    expect(fixed.press("Tab")).toBe(false);
  });

  it("edits through the undo history when the browser has `execCommand`", () => {
    const execCommand = vi.fn(() => true);
    Object.assign(document, { execCommand });

    const typed = editor("a");
    typed.select(1);
    typed.press("Tab");
    expect(execCommand).toHaveBeenLastCalledWith("insertText", false, "  ");

    // Outdenting a line of spaces leaves no text to insert.
    const emptied = editor("  ");
    emptied.press("Tab", { shiftKey: true });
    expect(execCommand).toHaveBeenLastCalledWith("delete", false, "");
  });

  it("emits and colors the text while an IME composes it", async () => {
    const { wrapper, field, last } = editor("a");
    field.element.dispatchEvent(new CompositionEvent("compositionstart"));
    field.element.value = "aに";
    field.element.dispatchEvent(new InputEvent("input", { isComposing: true }));
    await flushPromises();

    expect(last()).toBe("aに");
    expect(field.element.value).toBe("aに");
    expect(wrapper.get('[data-slot="code-editor-highlight"]').text()).toBe("aに");
  });

  it("names the field from `label`, else from a default", () => {
    expect(editor("a", { title: "main.ts", label: "Config" }).field.attributes("aria-label")).toBe(
      "Config",
    );
    expect(editor("a").field.attributes("aria-label")).toBe("Code editor");
  });

  it("tells how to leave, except when readonly", () => {
    const free = editor("a");
    expect(free.field.attributes("aria-description")).toContain("Escape");
    expect(free.wrapper.attributes("data-readonly")).toBeUndefined();

    const fixed = editor("a", { readonly: true });
    expect(fixed.field.attributes("aria-description")).toBeUndefined();
    expect(fixed.field.attributes("readonly")).toBeDefined();
    expect(fixed.wrapper.attributes("data-readonly")).toBe("true");
  });

  it("puts the `actions` slot in the header, even with nothing else in it", () => {
    const wrapper = mount(CodeEditor, {
      props: { copyable: false },
      slots: { actions: "<button>Run</button>" },
    });

    expect(wrapper.get('[data-slot="code-block-header"]').text()).toBe("Run");
  });

  it("has a copy button unless `copyable` is false", () => {
    expect(editor("a").wrapper.find('[data-slot="code-block-copy-button"]').exists()).toBe(true);
    expect(
      editor("a", { copyable: false, title: "a.ts" })
        .wrapper.find('[data-slot="code-block-copy-button"]')
        .exists(),
    ).toBe(false);
  });

  it("renders the code on the server, and hydrates without warnings", async () => {
    const app = () =>
      createSSRApp({ render: () => h(CodeEditor, { modelValue: "a\nb", title: "a.ts" }) });
    const host = document.createElement("div");
    host.innerHTML = await renderToString(app());

    expect(host.querySelector("textarea")?.value).toBe("a\nb");
    expect(host.querySelector('[data-slot="code-editor-highlight"]')?.textContent).toContain("b");

    const warn = vi.spyOn(console, "warn");
    const error = vi.spyOn(console, "error");
    const client = app();
    client.mount(host);
    await flushPromises();

    expect(warn).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    client.unmount();
    vi.restoreAllMocks();
  });
});
