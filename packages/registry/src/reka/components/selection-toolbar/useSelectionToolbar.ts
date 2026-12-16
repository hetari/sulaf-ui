import { inject } from "vue";

import { SELECTION_TOOLBAR_KEY } from "./context";
import type { SelectionToolbarContext } from "./context";

/** Reads the selected text and the open state. Call it inside `SelectionToolbar`. */
export function useSelectionToolbar(): SelectionToolbarContext {
  const context = inject(SELECTION_TOOLBAR_KEY);
  if (!context) throw new Error("useSelectionToolbar must be used inside <SelectionToolbar>");
  return context;
}
