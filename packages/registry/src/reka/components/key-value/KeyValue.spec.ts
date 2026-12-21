import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";

import {
  KeyValue,
  KeyValueError,
  KeyValueItem,
  KeyValueKeyInput,
  KeyValueList,
  KeyValueRemove,
} from ".";
import { parsePairs } from "./parse";
import type { KeyValuePair } from "./types";

describe("parsePairs", () => {
  it("reads =, colon and tab separated lines", () => {
    expect(parsePairs("A=1\nB: 2\nC\t3")).toEqual([
      { key: "A", value: "1" },
      { key: "B", value: "2" },
      { key: "C", value: "3" },
    ]);
  });

  it("keeps = and : inside the value", () => {
    expect(parsePairs("URL=postgresql://localhost:5432/db?a=b")).toEqual([
      { key: "URL", value: "postgresql://localhost:5432/db?a=b" },
    ]);
  });

  it("skips comments, blank lines and lines without a separator", () => {
    expect(parsePairs("# note\n\nplain\nexport A=1")).toEqual([{ key: "A", value: "1" }]);
  });

  it("strips quotes only when asked", () => {
    expect(parsePairs(`A="x y"`)).toEqual([{ key: "A", value: "x y" }]);
    expect(parsePairs(`A="x y"`, { stripQuotes: false })).toEqual([{ key: "A", value: `"x y"` }]);
  });
});

describe("KeyValue motion", () => {
  const pair = { id: "1", key: "", value: "x" };
  const Demo = defineComponent({
    props: { disableAnimation: Boolean },
    setup: (props) => () =>
      h(KeyValue, { modelValue: [pair], disableAnimation: props.disableAnimation }, () =>
        h(KeyValueItem, { pair }, () => [
          h(KeyValueKeyInput),
          h(KeyValueRemove),
          h(KeyValueError, { field: "key" }),
        ]),
      ),
  });
  const classes = (disableAnimation: boolean, slot: string) =>
    mount(Demo, { props: { disableAnimation } }).get(`[data-slot="key-value-${slot}"]`).classes();

  it("turns all motion off with disableAnimation", () => {
    expect(classes(true, "error")).not.toContain("animate-in");
  });

  // A short fade may stay under reduced motion, so the error must never move or scale.
  it("only fades the error, which is safe for reduced motion", () => {
    const error = classes(false, "error");
    expect(error).toContain("fade-in-0");
    for (const movement of ["slide-", "zoom-", "spin-"]) {
      expect(error.some((name) => name.startsWith(movement))).toBe(false);
    }
  });
});

describe("KeyValue row motion", () => {
  type FakeAnimation = { onfinish?: () => void };
  const animate = vi.fn<(...args: unknown[]) => FakeAnimation>(() => ({}));
  const ITEM = '[data-slot="key-value-item"]';

  beforeEach(() => {
    // jsdom has no Web Animations.
    Object.defineProperty(HTMLElement.prototype, "animate", { value: animate, configurable: true });
  });

  afterEach(() => {
    animate.mockClear();
    Reflect.deleteProperty(HTMLElement.prototype, "animate");
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  function mountList(props: { disableAnimation?: boolean } = {}) {
    return mount(KeyValue, {
      attachTo: document.body,
      props: {
        ...props,
        modelValue: ["a", "b", "c"].map((id) => ({ id, key: id, value: "" })),
      },
      slots: {
        default: () =>
          h(KeyValueList, null, {
            default: ({ pairs }: { pairs: KeyValuePair[] }) =>
              pairs.map((pair) =>
                h(KeyValueItem, { key: pair.id, pair }, () => [
                  h(KeyValueKeyInput),
                  h(KeyValueRemove),
                ]),
              ),
          }),
      },
      global: { stubs: { TransitionGroup: false } },
    });
  }

  async function removeMiddle(wrapper: ReturnType<typeof mountList>) {
    const pairs: KeyValuePair[] = wrapper.props("modelValue") ?? [];
    await wrapper.setProps({ modelValue: pairs.filter((pair) => pair.id !== "b") });
    await nextTick();
  }

  it("does not animate the first rows", async () => {
    mountList();
    await nextTick();
    expect(animate).not.toHaveBeenCalled();
  });

  it("keeps a removed row inert until its exit ends", async () => {
    const wrapper = mountList();
    await removeMiddle(wrapper);

    const rows = wrapper.element.querySelectorAll(ITEM);
    expect(rows).toHaveLength(3);
    expect(rows[1]?.hasAttribute("inert")).toBe(true);

    const exit = animate.mock.results.at(-1)?.value as FakeAnimation;
    exit.onfinish?.();
    expect(wrapper.element.querySelectorAll(ITEM)).toHaveLength(2);
  });

  it("removes a row at once with disableAnimation", async () => {
    const wrapper = mountList({ disableAnimation: true });
    await removeMiddle(wrapper);
    expect(animate).not.toHaveBeenCalled();
    expect(wrapper.element.querySelectorAll(ITEM)).toHaveLength(2);
  });

  it("removes a row at once when the user asks for reduced motion", async () => {
    vi.stubGlobal("matchMedia", (media: string) => ({
      media,
      matches: media.includes("reduce"),
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const wrapper = mountList();
    await nextTick();
    await removeMiddle(wrapper);
    expect(animate).not.toHaveBeenCalled();
    expect(wrapper.element.querySelectorAll(ITEM)).toHaveLength(2);
  });
});
