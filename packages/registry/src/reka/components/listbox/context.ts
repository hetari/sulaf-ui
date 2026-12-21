import { createContext } from "reka-ui";
import type { Ref } from "vue";

export type ListboxContext = {
  disableAnimation: Readonly<Ref<boolean>>;
};

export const [useListboxContext, provideListboxContext] = createContext<ListboxContext>("Listbox");
