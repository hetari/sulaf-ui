import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick } from "vue";

import { ActionBar, ActionBarItem } from ".";

const render = (onSelect?: (event: MouseEvent) => void) =>
  mount(
    defineComponent({
      components: { ActionBar, ActionBarItem },
      setup: () => ({ onSelect }),
      template: `<ActionBar default-open disable-portal>
        <ActionBarItem @select="onSelect">Delete</ActionBarItem>
      </ActionBar>`,
    }),
    { attachTo: document.body },
  );

describe("ActionBar", () => {
  it("runs an item, then closes", async () => {
    const onSelect = vi.fn();
    const wrapper = render(onSelect);
    await nextTick();
    await wrapper.get('[data-slot="action-bar-item"]').trigger("click");
    expect(onSelect).toHaveBeenCalledOnce();
    expect(wrapper.find('[role="toolbar"]').exists()).toBe(false);
    wrapper.unmount();
  });

  it("stays open when select is prevented, and closes on Escape", async () => {
    const wrapper = render((event) => event.preventDefault());
    await nextTick();
    await wrapper.get('[data-slot="action-bar-item"]').trigger("click");
    expect(wrapper.find('[role="toolbar"]').exists()).toBe(true);
    await wrapper.get('[data-slot="action-bar-item"]').trigger("keydown", { key: "Escape" });
    expect(wrapper.find('[role="toolbar"]').exists()).toBe(false);
    wrapper.unmount();
  });
});
