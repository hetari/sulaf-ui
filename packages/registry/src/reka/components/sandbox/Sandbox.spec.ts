import { type VueWrapper, enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";

import { buildSandboxDocument } from "./buildSandboxDocument";
import Sandbox from "./Sandbox.vue";

const files = {
  "index.html": `<link rel="stylesheet" href="styles.css"><script src="./script.js" defer></script><p>Hi</p>`,
  "styles.css": "p { color: red }",
  "script.js": `console.log("</script>")`,
};

enableAutoUnmount(afterEach);

const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");

// The frame only gets a window while the sandbox is in the document.
async function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(Sandbox, { props: { files, ...props }, attachTo: document.body });
  await flushPromises();
  return wrapper;
}

const post = (data: unknown, source: Window | null) =>
  window.dispatchEvent(new MessageEvent("message", { data, source }));

const frameWindow = (wrapper: VueWrapper) =>
  wrapper.get<HTMLIFrameElement>("iframe").element.contentWindow;

const tabList = (wrapper: VueWrapper, label: "View" | "Files") =>
  wrapper.get(`[role="tablist"][aria-label="${label}"]`);

const selected = (wrapper: VueWrapper, label: "View" | "Files") =>
  tabList(wrapper, label).get('[role="tab"][aria-selected="true"]').text();

// Presses a key on the focused tab, and gives the tab that then has focus.
async function press(wrapper: VueWrapper, key: string) {
  const focused = wrapper
    .findAll('[role="tab"]')
    .find((tab) => tab.element === document.activeElement);
  await focused!.trigger("keydown", { key });
  await flushPromises();
  return document.activeElement?.textContent?.trim();
}

describe("buildSandboxDocument", () => {
  it("puts linked files inline, and moves a deferred script to the end", () => {
    const html = buildSandboxDocument(files);

    expect(html).toContain("p { color: red }");
    expect(html).toContain(`console.log("<\\/script>")`);
    expect(html).not.toContain("href=");
    expect(html.indexOf("<p>Hi</p>")).toBeLessThan(html.indexOf('console.log("'));
  });

  it("keeps links to files it does not have", () => {
    const html = buildSandboxDocument({
      "index.html": `<script src="https://a.test/x.js"></script>`,
    });
    expect(html).toContain("https://a.test/x.js");
  });

  it("does not let a file end its own tag", () => {
    const html = buildSandboxDocument({
      "index.html": `<link rel="stylesheet" href="a.css"><script src="a.js"></script><p>after</p>`,
      "a.css": `p::after { content: "</STYLE>" }`,
      "a.js": `const tags = "</SCRIPT><!--<script>";`,
    });
    const page = parse(html);

    expect(page.querySelector("style:last-of-type")?.textContent).toBe(
      `p::after { content: "<\\/STYLE>" }`,
    );
    expect(page.querySelector("script:last-of-type")?.textContent).toBe(
      `const tags = "<\\/SCRIPT><\\!--<script>";`,
    );
    // Nothing of a file leaked into the page, and the page goes on after the script.
    expect(page.body.children).toHaveLength(1);
    expect(page.querySelector("p")?.textContent).toBe("after");
  });

  it("keeps the media of a stylesheet link", () => {
    const html = buildSandboxDocument({
      "index.html": `<link rel="stylesheet" href="print.css" media="print">`,
      "print.css": "p { display: none }",
    });
    expect(parse(html).querySelector('style[media="print"]')?.textContent).toBe(
      "p { display: none }",
    );
  });

  it("lets the page declare the names that the console bridge uses", () => {
    const bridge = parse(buildSandboxDocument({})).querySelector("script")!.textContent!;
    const parent = { postMessage: vi.fn() };
    const console = { log: vi.fn(), info() {}, debug() {}, warn() {}, error() {} };

    // One scope for both, as top-level names of two scripts in a page share one.
    const run = new Function(
      "parent",
      "console",
      "addEventListener",
      `${bridge}\nconst send = 1; const format = 2; console.log("hi", { a: send + format });`,
    );
    run(parent, console, () => {});

    expect(parent.postMessage).toHaveBeenCalledWith(
      { sandboxLog: { level: "log", text: 'hi {"a":3}' } },
      "*",
    );
  });
});

describe("Sandbox", () => {
  it("shows a tab for each file", () => {
    const wrapper = mount(Sandbox, { props: { files } });
    const tabs = wrapper.findAll('[role="tab"]').map((tab) => tab.text());

    expect(tabs).toEqual(["code", "preview", "index.html", "styles.css", "script.js"]);
    expect(wrapper.find("iframe").exists()).toBe(false);
  });

  it("keeps the frame away from the app", () => {
    const wrapper = mount(Sandbox, { props: { files, tab: "preview" } });
    expect(wrapper.get("iframe").attributes("sandbox")).not.toContain("allow-same-origin");
  });

  it("opens the first file for a name it does not have", async () => {
    const wrapper = await render({ file: "nope.css" });

    expect(selected(wrapper, "Files")).toBe("index.html");
    expect(wrapper.get("textarea").attributes("aria-label")).toBe("index.html");
  });

  it("moves through the view tabs with the keyboard", async () => {
    const wrapper = await render();
    tabList(wrapper, "View").get<HTMLButtonElement>('[aria-selected="true"]').element.focus();

    for (const [key, name] of [
      ["ArrowRight", "preview"],
      ["ArrowLeft", "code"],
      ["End", "preview"],
      ["Home", "code"],
    ] as const) {
      // oxlint-disable-next-line no-await-in-loop -- each key starts where the last one left.
      expect(await press(wrapper, key)).toBe(name);
      expect(selected(wrapper, "View")).toBe(name);
    }
  });

  it("moves through the file tabs with the keyboard", async () => {
    const wrapper = await render();
    tabList(wrapper, "Files").get<HTMLButtonElement>('[aria-selected="true"]').element.focus();

    for (const [key, name] of [
      ["ArrowRight", "styles.css"],
      ["ArrowLeft", "index.html"],
      ["End", "script.js"],
      ["Home", "index.html"],
    ] as const) {
      // oxlint-disable-next-line no-await-in-loop -- each key starts where the last one left.
      expect(await press(wrapper, key)).toBe(name);
      expect(selected(wrapper, "Files")).toBe(name);
    }
  });
});

describe("Sandbox console", () => {
  const line = (text: unknown, level = "log") => ({ sandboxLog: { level, text } });

  it("lists what its own frame posts, and nothing else", async () => {
    const wrapper = await render({ tab: "preview" });

    post(line("from the app"), window);
    post(line("from nowhere"), null);
    post(line(42), frameWindow(wrapper));
    post({ sandboxLog: null }, frameWindow(wrapper));
    post("text", frameWindow(wrapper));
    post(line("<b>boom</b>", "error"), frameWindow(wrapper));
    await flushPromises();

    const items = wrapper.findAll('[role="log"] li');
    expect(items).toHaveLength(1);
    expect(items[0]!.text()).toContain("Error:");
    expect(items[0]!.text()).toContain("<b>boom</b>");
    expect(items[0]!.attributes("data-level")).toBe("error");
  });

  it("keeps the list a list, and takes focus only while it has lines", async () => {
    const wrapper = await render({ tab: "preview" });
    const log = wrapper.get('[role="log"]');

    expect(log.element.tagName).toBe("DIV");
    expect(wrapper.get('[role="log"] ul').attributes("role")).toBeUndefined();
    expect(log.attributes("tabindex")).toBeUndefined();

    post(line("one"), frameWindow(wrapper));
    await flushPromises();
    expect(log.attributes("tabindex")).toBe("0");

    await wrapper.get('[aria-label="Clear console"]').trigger("click");
    expect(wrapper.findAll("li")).toHaveLength(0);
    expect(log.attributes("tabindex")).toBeUndefined();
  });

  it("keeps the last 200 lines, and the element of each one", async () => {
    const wrapper = await render({ tab: "preview" });
    const source = frameWindow(wrapper);

    for (let index = 0; index < 200; index++) post(line(`line ${index}`), source);
    await flushPromises();
    const second = wrapper.findAll("li")[1]!.element;

    post(line("line 200"), source);
    await flushPromises();
    const items = wrapper.findAll("li");

    expect(items).toHaveLength(200);
    // Only a new element is announced, so the old lines must not be rewritten.
    expect(items[0]!.element).toBe(second);
    expect(items[0]!.text()).toBe("line 1");
    expect(items[199]!.text()).toBe("line 200");
  });
});
