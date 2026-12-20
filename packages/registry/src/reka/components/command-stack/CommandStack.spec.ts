import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import { CommandStack, CommandStackList, CommandStackPage } from ".";

const { animate } = vi.hoisted(() => ({ animate: vi.fn(() => Promise.resolve()) }));
vi.mock("motion-v", () => ({ animate }));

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
});

afterEach(() => {
  animate.mockClear();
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
    expect(animate.mock.lastCall).toMatchObject([
      {},
      { transform: ["translateX(12px) scale(1)", expect.any(String)] },
      {},
    ]);

    pages.value = ["root"];
    await flushPromises();
    expect(animate.mock.lastCall).toMatchObject([
      {},
      { transform: ["translateX(-12px) scale(1)", expect.any(String)] },
      {},
    ]);
  });

  it("only fades a new page with reduced motion", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"),
      addEventListener() {},
      removeEventListener() {},
    }));
    await openPage(false);
    expect(animate).toHaveBeenCalledWith(expect.anything(), { opacity: [0, 1] }, expect.anything());
  });
});
