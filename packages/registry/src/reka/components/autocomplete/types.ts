import type { ComboboxRootEmits, ComboboxRootProps } from "reka-ui";

export type AutocompleteProps = ComboboxRootProps & {
  /** Text in the input. `v-model:search-term`. */
  searchTerm?: string;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
};

export type AutocompleteEmits = ComboboxRootEmits & {
  /** The input text changed. */
  "update:searchTerm": [searchTerm: string];
};
