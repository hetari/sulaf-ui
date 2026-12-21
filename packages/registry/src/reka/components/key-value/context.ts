import { createContext } from "reka-ui";
import type { ComputedRef, Ref } from "vue";

import type { KeyValueErrors, KeyValuePair } from "./types";

export type KeyValueContext = {
  pairs: Ref<KeyValuePair[]>;
  errors: ComputedRef<Map<string, KeyValueErrors>>;
  disabled: Ref<boolean>;
  readonly: Ref<boolean>;
  disableAnimation: Ref<boolean>;
  canAdd: ComputedRef<boolean>;
  canRemove: ComputedRef<boolean>;
  add: (key?: string, value?: string) => void;
  remove: (id: string) => void;
  update: (id: string, patch: Partial<Pick<KeyValuePair, "key" | "value">>) => void;
  /** Trims a pair when the user leaves a field. */
  normalize: (id: string) => void;
  /** Inserts the pairs found in `text`. Returns false when it found none, so the paste goes on as text. */
  paste: (id: string, text: string, field: "key" | "value") => boolean;
  focus: (index: number, field: "key" | "value") => void;
};

export type KeyValueItemContext = {
  pair: ComputedRef<KeyValuePair>;
  index: ComputedRef<number>;
  errors: ComputedRef<KeyValueErrors>;
  /** Id of the error text of a field, so its input can point to it. */
  errorIds: Record<keyof KeyValueErrors, string>;
};

export const [injectKeyValueContext, provideKeyValueContext] =
  createContext<KeyValueContext>("KeyValue");

export const [injectKeyValueItemContext, provideKeyValueItemContext] =
  createContext<KeyValueItemContext>("KeyValueItem");
