import { readFileSync } from "node:fs";

import { mount } from "@vue/test-utils";
import { resolve } from "pathe";
import { describe, expect, it } from "vitest";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";

import { cssSourceToRegistryCss } from "../../../../scripts/css-to-registry";
import Basic from "./examples/basic.vue";
import item from "./item";

/** What the build puts in the `css` of the registry item. */
const css = cssSourceToRegistryCss(
  readFileSync(resolve(import.meta.dirname, "highlight.css"), "utf8"),
);

function marks(props: InstanceType<typeof Basic>["$props"]) {
  return mount(Basic, { props })
    .findAll("mark")
    .map((mark) => mark.text());
}

describe("highlight item", () => {
  it("is a lib, so that the install keeps the user's variables", () => {
    expect(item.type).toBe("registry:lib");
  });

  it("adds only its own text colors, for both themes", () => {
    const tokens = ["info-foreground", "success-foreground", "warning-foreground"];

    expect(Object.keys(item.cssVars?.light)).toEqual(tokens);
    expect(Object.keys(item.cssVars?.dark)).toEqual(tokens);
    expect(Object.keys(item.cssVars?.theme)).toEqual(tokens.map((token) => `color-${token}`));
  });

  it("ships the pill, the squiggle and the color utility", () => {
    expect(Object.keys(css)).toEqual([
      "@utility highlight",
      "@utility highlight-squiggle",
      "@utility highlight-*",
    ]);
    expect(css["@utility highlight-*"]).toEqual({
      "&": { "--highlight-color": "--value(--color-*)" },
    });
  });

  it("keeps a mark in forced colors", () => {
    expect(css["@utility highlight"]).toMatchObject({
      "&": { "@apply forced-colors:bg-[Mark] forced-colors:text-[MarkText]": {} },
    });
    expect(css["@utility highlight-squiggle"]).toMatchObject({
      "&": { "@apply forced-colors:underline": {} },
      "&::after": { "@apply forced-colors:hidden": {} },
    });
  });
});

describe("highlight/basic demo", () => {
  it("wraps each match in a mark and keeps the sentence", () => {
    const wrapper = mount(Basic, { props: { text: "one two one", search: "one" } });

    expect(wrapper.findAll("mark").map((mark) => mark.text())).toEqual(["one", "one"]);
    expect(wrapper.text()).toBe("one two one");
  });

  it("takes the longest word first", () => {
    expect(marks({ text: "a highlighter", search: "high, highlighter" })).toEqual(["highlighter"]);
  });

  it("ignores the case unless caseSensitive is set", () => {
    expect(marks({ text: "Word word", search: "word" })).toEqual(["Word", "word"]);
    expect(marks({ text: "Word word", search: "word", caseSensitive: true })).toEqual(["word"]);
  });

  it("keeps its place after a letter that grows when lower-cased", () => {
    expect(marks({ text: "İİ marks", search: "marks" })).toEqual(["marks"]);
  });

  it("marks nothing for an empty search", () => {
    expect(marks({ text: "one two", search: " , " })).toEqual([]);
  });

  it("puts the variant and color classes on the mark", () => {
    const wrapper = mount(Basic, { props: { variant: "squiggle", color: "info" } });

    expect(wrapper.get("mark").classes()).toEqual([
      "highlight-squiggle",
      "highlight-info-foreground",
    ]);
  });

  it("renders the marks on the server", async () => {
    const html = await renderToString(createSSRApp(Basic, { text: "one two", search: "two" }));

    expect(html).toContain('<mark class="highlight">two</mark>');
  });
});
