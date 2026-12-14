import type { ComboboxRootEmits, ComboboxRootProps } from "reka-ui";

export type AutocompleteProps = ComboboxRootProps & {
  /** Text in the input. `v-model:search-term`. */
  searchTerm?: string;
};

export type AutocompleteEmits = ComboboxRootEmits & {
  "update:searchTerm": [searchTerm: string];
};
