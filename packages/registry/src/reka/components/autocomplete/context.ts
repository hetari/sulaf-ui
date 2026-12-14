import { createContext } from "reka-ui";
import type { Ref } from "vue";

export type AutocompleteContext = {
  searchTerm: Ref<string>;
};

export const [useAutocompleteContext, provideAutocompleteContext] =
  createContext<AutocompleteContext>("Autocomplete");
