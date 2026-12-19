import { createContext } from "reka-ui";
import type { Ref } from "vue";

export type AutocompleteContext = {
  searchTerm: Ref<string>;
  disableAnimation: Readonly<Ref<boolean>>;
  /** The server filters, so an item that mounts is a new result. */
  ignoreFilter: Readonly<Ref<boolean>>;
};

export const [useAutocompleteContext, provideAutocompleteContext] =
  createContext<AutocompleteContext>("Autocomplete");
