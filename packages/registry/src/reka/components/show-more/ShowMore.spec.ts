import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import { ShowMore, ShowMoreButton, ShowMoreContent, ShowMoreItem } from ".";

// jsdom has no layout. A line is 20px, and text longer than 20 characters takes 200px.
vi.stubGlobal(
  "ResizeObserver",
  class {
    constructor(private callback: (entries: unknown[]) => void) {}
    observe(target: Element) {
      const blockSize = (target.textContent?.trim().length ?? 0) > 20 ? 200 : 20;
      const size = [{ blockSize, inlineSize: 100 }];
      // Async, like the browser: `useElementSize` reads the DOM once on mount first.
      queueMicrotask(() => this.callback([{ target, contentBoxSize: size }]));
    }
    unobserve() {}
    disconnect() {}
  },
);

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  document.body.innerHTML = "";
});

const long = "A text that is much longer than three lines.";

async function render(attrs = "", text = long) {
  const value = ref<string>();
  const wrapper = mount(
    defineComponent({
      components: { ShowMore, ShowMoreButton, ShowMoreContent, ShowMoreItem },
      setup: () => ({ value, text }),
      template: `<ShowMore ${attrs}>
        <ShowMoreItem v-slot="{ open: expanded }" value="a">
          <ShowMoreContent>{{ text }}</ShowMoreContent>
          <ShowMoreButton>{{ expanded ? "Less" : "More" }}</ShowMoreButton>
        </ShowMoreItem>
      </ShowMore>`,
    }),
    { attachTo: document.body },
  );
  wrappers.push(wrapper);
  await flushPromises();
  return { wrapper, value };
}

describe("ShowMore", () => {
  it("shows the button only when the content is too long", async () => {
    const { wrapper } = await render("", "Short");
    expect(wrapper.find('[data-slot="show-more-button"]').exists()).toBe(false);
  });

  it("opens and closes without v-model", async () => {
    const { wrapper } = await render();
    const button = wrapper.get('[data-slot="show-more-button"]');
    expect(button.attributes("aria-expanded")).toBe("false");

    await button.trigger("click");
    await flushPromises();
    expect(button.attributes("aria-expanded")).toBe("true");
    expect(button.text()).toBe("Less");

    await button.trigger("click");
    await flushPromises();
    expect(button.attributes("aria-expanded")).toBe("false");
  });

  it("starts open with defaultValue", async () => {
    const { wrapper } = await render('default-value="a"');
    expect(wrapper.get('[data-slot="show-more-button"]').text()).toBe("Less");
  });

  it("keeps v-model and the button in step", async () => {
    const { wrapper, value } = await render('v-model="value"');
    const button = wrapper.get('[data-slot="show-more-button"]');

    await button.trigger("click");
    await flushPromises();
    expect(value.value).toBe("a");

    value.value = undefined;
    await flushPromises();
    expect(button.attributes("aria-expanded")).toBe("false");

    value.value = "a";
    await flushPromises();
    expect(button.attributes("aria-expanded")).toBe("true");
  });

  it("keeps the content rendered while collapsed", async () => {
    const { wrapper } = await render();
    expect(wrapper.text()).toContain(long);
  });
});
