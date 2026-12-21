import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";

import { Listbox, ListboxContent, ListboxItem } from ".";

// jsdom has neither; the scroll area and the highlight need them.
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
});

function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(
    defineComponent({
      components: { Listbox, ListboxContent, ListboxItem },
      setup: () => ({ props }),
      template: `<Listbox v-bind="props" default-value="a">
        <ListboxContent>
          <ListboxItem value="a">A</ListboxItem>
          <ListboxItem value="b">B</ListboxItem>
        </ListboxContent>
      </Listbox>`,
    }),
    { attachTo: document.body },
  );
  wrappers.push(wrapper);
  const marks = () => wrapper.findAll("[data-slot=listbox-item-indicator]");
  return { wrapper, marks };
}

describe("Listbox", () => {
  it("moves the check mark to the picked item", async () => {
    const { wrapper, marks } = render();
    const states = () => marks().map((mark) => mark.attributes("data-state"));
    expect(states()).toEqual(["checked", "unchecked"]);
    await wrapper.findAll("[data-slot=listbox-item]")[1]!.trigger("click");
    expect(states()).toEqual(["unchecked", "checked"]);
  });

  it("has no transition with disableAnimation", () => {
    const { marks } = render({ disableAnimation: true });
    for (const mark of marks()) {
      const classes = mark.classes();
      expect(classes).toContain("data-[state=unchecked]:opacity-0");
      expect(
        classes.filter((name) => name.includes("transition") || name.includes("duration")),
      ).toEqual([]);
    }
  });

  it("only fades for a user who asks for reduced motion", () => {
    const { marks } = render({ disableAnimation: false });
    const classes = marks()[0]!.classes();
    // jsdom has no media queries, so check that all movement is behind `motion-safe:`.
    expect(classes).toContain("transition-opacity");
    const movement = classes.filter((name) => name.includes("scale") || name.includes("inset"));
    expect(movement.length).toBeGreaterThan(0);
    expect(movement.every((name) => name.startsWith("motion-safe:"))).toBe(true);
  });
});
