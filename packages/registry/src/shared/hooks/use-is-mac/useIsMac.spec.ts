import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";

import { useIsMac } from "./useIsMac";

const Probe = defineComponent(() => {
  const isMac = useIsMac();
  return () => h("kbd", isMac.value ? "⌘K" : "Ctrl K");
});

describe("useIsMac", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shows the Mac hint after mount on macOS", async () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" });
    const wrapper = mount(Probe);
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).toBe("⌘K");
    wrapper.unmount();
  });

  it("does not take an iPhone for a Mac", async () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (iPhone; CPU like Mac OS X)" });
    const wrapper = mount(Probe);
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).toBe("Ctrl K");
    wrapper.unmount();
  });
});
