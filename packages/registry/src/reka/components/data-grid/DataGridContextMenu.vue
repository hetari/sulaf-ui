<script setup lang="ts">
import { ClipboardPasteIcon, CopyIcon, ScissorsIcon, Trash2Icon, XIcon } from "@lucide/vue";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@sulaf/ui/components/ui/context-menu";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { useIsMac } from "../../../shared/hooks/use-is-mac";
import { useDataGridContext } from "./context";
import { popupMotion } from "./motion";

const { grid, disableAnimation } = useDataGridContext();
const isMac = useIsMac();
const mod = computed(() => (isMac.value ? "⌘" : "Ctrl"));
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger as-child>
      <slot />
    </ContextMenuTrigger>
    <ContextMenuContent
      data-slot="data-grid-context-menu"
      :class="
        cn(
          'min-w-48 origin-(--reka-context-menu-content-transform-origin)',
          popupMotion(disableAnimation),
        )
      "
      @close-auto-focus.prevent="grid.focus()"
    >
      <ContextMenuItem @select="grid.copy()">
        <CopyIcon /> Copy <ContextMenuShortcut>{{ mod }} C</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem :disabled="grid.readOnly" @select="grid.cut()">
        <ScissorsIcon /> Cut <ContextMenuShortcut>{{ mod }} X</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem :disabled="!grid.canPaste" @select="grid.paste()">
        <ClipboardPasteIcon /> Paste <ContextMenuShortcut>{{ mod }} V</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem :disabled="grid.readOnly" @select="grid.clear()">
        <XIcon /> Clear <ContextMenuShortcut>Del</ContextMenuShortcut>
      </ContextMenuItem>
      <template v-if="grid.canDeleteRows">
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive" @select="grid.deleteSelectedRows()">
          <Trash2Icon /> Delete rows
        </ContextMenuItem>
      </template>
    </ContextMenuContent>
  </ContextMenu>
</template>
