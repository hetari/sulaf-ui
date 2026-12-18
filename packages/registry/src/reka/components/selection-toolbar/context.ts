import type { InjectionKey, Ref } from "vue";

/** State that `SelectionToolbar` shares with its parts. */
export interface SelectionToolbarContext {
  /** The trimmed selected text. */
  selectedText: Readonly<Ref<string>>;
  open: Readonly<Ref<boolean>>;
  /** Reads the selection again. Call it after an action changes the text. */
  refresh: () => void;
  /** The text was just copied. It goes back to `false` on its own. */
  copied: Readonly<Ref<boolean>>;
  /** Shows and announces that the copy worked. */
  showCopied: () => void;
  disableAnimation: Readonly<Ref<boolean>>;
}

export const SELECTION_TOOLBAR_KEY: InjectionKey<SelectionToolbarContext> =
  Symbol("SelectionToolbar");
