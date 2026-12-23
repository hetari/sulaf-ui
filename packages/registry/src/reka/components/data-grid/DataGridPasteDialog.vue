<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@sulaf/ui/components/ui/dialog";
import { useCached } from "@vueuse/core";
import { computed } from "vue";

import { useDataGridContext } from "./context";
import { popupMotion } from "./motion";

const { grid, disableAnimation } = useDataGridContext();

// Keeps the last number while the dialog fades out.
const rowsNeeded = useCached(
  computed(() => grid.pasteRequest?.rowsNeeded ?? 0),
  (next) => next === 0,
);
</script>

<template>
  <Dialog :open="grid.pasteRequest !== null" @update:open="grid.answerPaste(null)">
    <DialogContent
      data-slot="data-grid-paste-dialog"
      :class="popupMotion(disableAnimation)"
      @close-auto-focus.prevent="grid.focus()"
    >
      <DialogHeader>
        <DialogTitle>Add {{ rowsNeeded }} {{ rowsNeeded === 1 ? "row" : "rows" }}?</DialogTitle>
        <DialogDescription>
          You copied more rows than the grid has from this cell down.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline" @click="grid.answerPaste(false)">Paste what fits</Button>
        <Button @click="grid.answerPaste(true)">Add rows and paste</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
