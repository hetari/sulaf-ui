import { inject } from "vue";

import { ACTION_BAR_KEY } from "./context";
import type { ActionBarContext } from "./context";

/** Reads the orientation and closes the bar. Call it inside `ActionBar`. */
export function useActionBar(): ActionBarContext {
  const context = inject(ACTION_BAR_KEY);
  if (!context) throw new Error("useActionBar must be used inside <ActionBar>");
  return context;
}
