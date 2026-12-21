import { createContext } from "reka-ui";
import type { DataOrientation } from "reka-ui";
import type { Ref } from "vue";

/** State that `ActionBar` shares with its parts. */
export interface ActionBarContext {
  orientation: Readonly<Ref<DataOrientation>>;
  close: () => void;
}

export const [useActionBar, provideActionBar] = createContext<ActionBarContext>("ActionBar");
