import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import { CommandStack, CommandStackList, CommandStackPage } from ".";

const animate = vi.fn();

async function openPage(disableAnimation: boolean) {
  const pages = ref(["root"]);
  mount(
    defineComponent({
      components: { CommandStack, CommandStackList, CommandStackPage },
      setup: () => ({ pages, disableAnimation }),
      template: `<CommandStack v-model:pages="pages" :disable-animation="disableAnimation">
        <CommandStackList>
          <CommandStackPage value="root">Root</CommandStackPage>
          <CommandStackPage value="next">Next</CommandStackPage>
        </CommandStackList>
      </CommandStack>`,
    }),
    { attachTo: document.body },
  );
  await flushPromises();
  pages.value = ["root", "next"];
  await flushPromises();
  return pages;
}

beforeEach(() => {
  // jsdom has none of these.
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  HTMLElement.prototype.scrollTo = vi.fn();
  HTMLElement.prototype.animate = animate;
});

afterEach(() => {
  animate.mockReset();
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("CommandStack animation", () => {
  it("does not animate with disableAnimation", async () => {
    await openPage(true);
    expect(animate).not.toHaveBeenCalled();
  });

  it("slides a deeper page from the end and an earlier one from the start", async () => {
    const pages = await openPage(false);
    expect(animate.mock.lastCall?.[0].transform[0]).toContain("translateX(8px)");

    pages.value = ["root"];
    await flushPromises();
    expect(animate.mock.lastCall?.[0].transform[0]).toContain("translateX(-8px)");
  });

  it("only fades a new page with reduced motion", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      addEventListener() {},
      removeEventListener() {},
    }));
    await openPage(false);
    expect(animate).toHaveBeenCalledWith({ opacity: [0, 1] }, expect.anything());
  });
});
