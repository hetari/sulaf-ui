import { createContext } from "reka-ui";
import type { ComputedRef } from "vue";

export type EditableContext = {
  /** The triggers animate in. `false` until the first switch, so nothing plays on page load. */
  animated: ComputedRef<boolean>;
};

export const [injectEditableContext, provideEditableContext] =
  createContext<EditableContext>("Editable");
