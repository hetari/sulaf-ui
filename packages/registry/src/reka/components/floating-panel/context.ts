import { createContext } from "reka-ui";
import type { Ref } from "vue";

import type { FloatingPanelStage } from "./types";
import type { FloatingPanelWindow } from "./useFloatingPanelWindow";
import type { usePersistedFloatingPanel } from "./usePersistedFloatingPanel";

/** State that `FloatingPanel` shares with its parts. */
export interface FloatingPanelContext extends FloatingPanelWindow {
  stage: Readonly<Ref<FloatingPanelStage>>;
  setStage: (stage: FloatingPanelStage) => void;
  draggable: Readonly<Ref<boolean>>;
  resizable: Readonly<Ref<boolean>>;
  closeOnEscape: Readonly<Ref<boolean>>;
  disableAnimation: Readonly<Ref<boolean>>;
  /** Set when the panel has `persist`. Its content then renders in `FloatingPanelOutlet`. */
  persisted?: ReturnType<typeof usePersistedFloatingPanel>;
}

export const [useFloatingPanel, provideFloatingPanel] =
  createContext<FloatingPanelContext>("FloatingPanel");
