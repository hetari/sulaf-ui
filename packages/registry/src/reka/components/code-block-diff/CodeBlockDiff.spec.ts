import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { createSSRApp, defineComponent, h } from "vue";
import { renderToString } from "vue/server-renderer";

import { CodeBlockDiff, CodeBlockDiffContent, CodeBlockDiffStepper } from ".";
import type { CodeBlockDiffProps } from "./types";

enableAutoUnmount(afterEach);

const steps = [
  { code: "const a = 1;\nreturn a;", title: "Start" },
  { code: "const a = 2;\nreturn a;", title: "Change the value", description: "Now it is 2." },
  { code: "return 2;" },
];

const block = (props: Partial<CodeBlockDiffProps> = {}) =>
  defineComponent({
    render: () =>
      h(
        CodeBlockDiff,
        { steps, ...props },
        { default: () => [h(CodeBlockDiffStepper), h(CodeBlockDiffContent)] },
      ),
  });

const render = (props?: Partial<CodeBlockDiffProps>) =>
  mount(block(props), {
    attachTo: document.body,
    global: { stubs: { TransitionGroup: false } },
  });

type Wrapper = ReturnType<typeof render>;
const lines = (wrapper: Wrapper) =>
  wrapper
    .findAll('[data-slot="code-block-line"]')
    .map((line) => [line.attributes("data-variant"), line.text()]);
const button = (wrapper: Wrapper, name: string) => wrapper.get(`[aria-label="${name}"]`);

describe("CodeBlockDiff", () => {
  it("walks through the steps with the buttons, and stops at both ends", async () => {
    const wrapper = render({ disableAnimation: true });
    const root = wrapper.get('[data-slot="code-block"]');
    expect(button(wrapper, "Previous step").attributes("aria-disabled")).toBe("true");

    await button(wrapper, "Previous step").trigger("click");
    expect(root.attributes("data-step")).toBe("1");

    await button(wrapper, "Next step").trigger("click");
    await flushPromises();
    expect(lines(wrapper)).toEqual([
      ["removed", "const a = 1;"],
      ["added", "const a = 2;"],
      ["default", "return a;"],
    ]);
    expect(wrapper.text()).toContain("Change the value");
    expect(wrapper.text()).toContain("Now it is 2.");

    await button(wrapper, "Next step").trigger("click");
    await button(wrapper, "Next step").trigger("click");
    expect(root.attributes("data-step")).toBe("3");
    expect(button(wrapper, "Next step").attributes("aria-disabled")).toBe("true");
  });

  it("jumps to the step that is pressed", async () => {
    const wrapper = render();
    await flushPromises();
    await wrapper.findAll("button[data-state]")[2]!.trigger("mousedown", { button: 0 });
    expect(wrapper.get('[data-slot="code-block"]').attributes("data-step")).toBe("3");
  });

  it("follows a controlled step, and keeps it in range", async () => {
    const wrapper = mount(CodeBlockDiff, {
      props: { steps, step: 9 },
      slots: { default: (props: { code: string }) => props.code },
    });
    // A step out of range shows the last one.
    expect(wrapper.text()).toBe("return 2;");

    await wrapper.setProps({ step: 1 });
    expect(wrapper.text()).toContain("const a = 1;");
  });

  it("renders the default step on the server", async () => {
    const html = await renderToString(createSSRApp(block({ defaultStep: 2 })));
    expect(html).toContain('data-variant="removed"');
    expect(html).toContain("Now it is 2.");
  });
});
