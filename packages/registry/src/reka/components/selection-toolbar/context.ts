import type { InjectionKey, Ref } from "vue";

/** State that `SelectionToolbar` shares with its parts. */
export interface SelectionToolbarContext {
  /** The trimmed selected text. */
  selectedText: Readonly<Ref<string>>;
  open: Readonly<Ref<boolean>>;
  /** Reads the selection again. Call it after an action changes the text. */
  refresh: () => void;
}

export const SELECTION_TOOLBAR_KEY: InjectionKey<SelectionToolbarContext> =
  Symbol("SelectionToolbar");
