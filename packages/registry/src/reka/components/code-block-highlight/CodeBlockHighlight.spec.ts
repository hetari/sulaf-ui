import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";

import { CodeBlockHighlight } from ".";
import { parseLines } from "./parseLines";

enableAutoUnmount(afterEach);

const code = "one\ntwo\n\nfour";
const marked = (wrapper: ReturnType<typeof mount>) =>
  wrapper
    .findAll('[data-slot="code-block-line"]')
    .map((line) => line.attributes("data-highlighted") === "true");

describe("parseLines", () => {
  it("reads a number, a list and ranges", () => {
    expect([...parseLines(3)]).toEqual([3]);
    expect([...parseLines([2, 5])]).toEqual([2, 5]);
    expect([...parseLines("2, 4-6")]).toEqual([2, 4, 5, 6]);
  });

  it("marks nothing for text that is not a number, and for a backward range", () => {
    expect([...parseLines(undefined)]).toEqual([]);
    expect([...parseLines("")]).toEqual([]);
    expect([...parseLines("a-b,6-4")]).toEqual([]);
  });
});

describe("CodeBlockHighlight", () => {
  it("renders one line for each line of code, and marks the chosen ones", async () => {
    const wrapper = mount(CodeBlockHighlight, { props: { code, lines: "2-3" } });
    expect(marked(wrapper)).toEqual([false, true, true, false]);

    await wrapper.setProps({ lines: 4 });
    expect(marked(wrapper)).toEqual([false, false, false, true]);
  });

  it("puts attributes and classes on each line", () => {
    const wrapper = mount(CodeBlockHighlight, {
      props: { code: "a\nb", class: "tracking-wide" },
      attrs: { "data-test": "line" },
    });
    expect(wrapper.findAll('[data-test="line"].tracking-wide')).toHaveLength(2);
  });

  it("has no transition with disableAnimation", () => {
    const moving = mount(CodeBlockHighlight, { props: { code: "a" } });
    expect(moving.html()).toContain("motion-reduce:transition-none");

    const still = mount(CodeBlockHighlight, { props: { code: "a", disableAnimation: true } });
    expect(still.html()).not.toContain("transition-[");
  });

  it("renders the marked lines on the server", async () => {
    const html = await renderToString(
      createSSRApp({ render: () => h(CodeBlockHighlight, { code, lines: 1 }) }),
    );
    expect(html).toContain('data-highlighted="true"');
    expect(html).toContain("four");
  });
});
