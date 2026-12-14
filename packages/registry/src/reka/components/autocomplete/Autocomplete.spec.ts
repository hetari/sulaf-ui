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

async function render(initialSearchTerm = "") {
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
        },
        setup: () => ({ value, searchTerm }),
        template: `<Autocomplete v-model="value" v-model:search-term="searchTerm">
          <AutocompleteControl>
            <AutocompleteInput />
            <AutocompleteClear />
          </AutocompleteControl>
          <AutocompleteContent>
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
});
