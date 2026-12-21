import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteControl,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteLoading,
  AutocompleteTrigger,
} from ".";

// jsdom has neither; Reka's popper and listbox need them.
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
  document.body.innerHTML = "";
});

async function render(initialSearchTerm = "", disableAnimation = false) {
  const value = ref<string>();
  const searchTerm = ref(initialSearchTerm);
  wrappers.push(
    mount(
      defineComponent({
        components: {
          Autocomplete,
          AutocompleteClear,
          AutocompleteContent,
          AutocompleteControl,
          AutocompleteInput,
          AutocompleteItem,
          AutocompleteList,
          AutocompleteLoading,
          AutocompleteTrigger,
        },
        setup: () => ({ value, searchTerm, disableAnimation }),
        template: `<Autocomplete v-model="value" v-model:search-term="searchTerm" :disable-animation="disableAnimation">
          <AutocompleteControl>
            <AutocompleteInput />
            <AutocompleteClear />
            <AutocompleteTrigger />
          </AutocompleteControl>
          <AutocompleteContent>
            <AutocompleteLoading />
            <AutocompleteList>
              <AutocompleteItem value="Vue">Vue</AutocompleteItem>
              <AutocompleteItem value="React">React</AutocompleteItem>
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>`,
      }),
      { attachTo: document.body },
    ),
  );
  await flushPromises();
  return { value, searchTerm };
}

const input = () =>
  document.body.querySelector<HTMLInputElement>('[data-slot="autocomplete-input"]')!;
const items = () => [
  ...document.body.querySelectorAll<HTMLElement>('[data-slot="autocomplete-item"]'),
];

const part = (name: string) =>
  document.body.querySelector<HTMLElement>(`[data-slot="autocomplete-${name}"]`)!;

async function type(text: string) {
  input().value = text;
  input().dispatchEvent(new Event("input", { bubbles: true }));
  await flushPromises();
}

describe("Autocomplete", () => {
  it("reports the typed text, filters the items and selects one", async () => {
    const { value, searchTerm } = await render();
    await type("rea");
    expect(searchTerm.value).toBe("rea");
    expect(items().map((item) => item.textContent?.trim())).toEqual(["React"]);
    items()[0]!.click();
    await flushPromises();
    expect(value.value).toBe("React");
  });

  it("keeps a starting search term", async () => {
    const { searchTerm } = await render("rea");
    expect(searchTerm.value).toBe("rea");
    expect(input().value).toBe("rea");
  });

  it("empties the search term with the clear button", async () => {
    const { searchTerm } = await render();
    await type("vu");
    document.body.querySelector<HTMLElement>('[data-slot="autocomplete-clear"]')!.click();
    await flushPromises();
    expect(searchTerm.value).toBe("");
    expect(input().value).toBe("");
  });

  it("marks only the selected item as checked", async () => {
    await render();
    await type("vu");
    const indicator = () => part("item-indicator");
    expect(indicator().dataset.state).toBe("unchecked");
    items()[0]!.click();
    await flushPromises();
    await type("vu");
    expect(indicator().dataset.state).toBe("checked");
  });

  it("turns all motion off with disableAnimation", async () => {
    await render("", true);
    await type("vu");
    expect(part("content").classList).toContain("animate-none!");
    expect(part("loading").querySelector("svg")!.classList).toContain("animate-none");
    expect(part("trigger").querySelector("svg")!.getAttribute("class")).not.toContain("transition");
    expect(part("item-indicator").className).not.toContain("transition");
    expect(part("item-indicator").className).not.toContain("clip-path");
  });

  it("gates movement behind reduced motion without disableAnimation", async () => {
    await render();
    await type("vu");
    expect(part("content").classList).toContain("motion-reduce:[--tw-enter-scale:1]!");
    expect(part("content").classList).toContain("motion-reduce:[--tw-exit-translate-y:0]!");
    expect(part("item-indicator").classList).toContain("motion-safe:[clip-path:inset(0)]");
    expect(part("loading").querySelector("svg")!.classList).toContain(
      "motion-reduce:animate-pulse",
    );
    expect(part("trigger").querySelector("svg")!.classList).toContain(
      "motion-safe:transition-transform",
    );
  });
});
