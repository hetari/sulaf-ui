import type { DataOrientation } from "reka-ui";
import type { InjectionKey, Ref } from "vue";

/** State that `ActionBar` shares with its parts. */
export interface ActionBarContext {
  orientation: Readonly<Ref<DataOrientation>>;
  close: () => void;
}

export const ACTION_BAR_KEY: InjectionKey<ActionBarContext> = Symbol("ActionBar");
