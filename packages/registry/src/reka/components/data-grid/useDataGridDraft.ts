import { tryOnBeforeUnmount } from "@vueuse/core";

import type { DataGridMove } from "./types";

type EditorEmit = {
  (event: "commit", value: unknown, move?: DataGridMove): void;
  (event: "cancel"): void;
};

/** Ends an edit only once. An editor that closes or scrolls away also saves. */
export function useDataGridDraft(emit: EditorEmit, getValue: () => unknown) {
  let done = false;

  function save(move?: DataGridMove) {
    if (done) return;
    done = true;
    emit("commit", getValue(), move);
  }

  function cancel() {
    done = true;
    emit("cancel");
  }

  tryOnBeforeUnmount(() => save());

  return { save, cancel };
}
