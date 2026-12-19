<script setup lang="ts">
import { KeyboardIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@sulaf/ui/components/ui/dialog";
import { Input } from "@sulaf/ui/components/ui/input";
import { Kbd, KbdGroup } from "@sulaf/ui/components/ui/kbd";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { useEventListener } from "@vueuse/core";
import { computed, ref, watch } from "vue";

import { useIsMac } from "../../../shared/hooks/use-is-mac";
import { popupMotion } from "../data-grid";
import { getShortcuts } from "./shortcuts";
import type { DataGridKeyboardShortcutsProps } from "./types";

const props = defineProps<DataGridKeyboardShortcutsProps>();
const open = defineModel<boolean>("open", { default: false });

const isMac = useIsMac();
const query = ref("");

const groups = computed(() => {
  const text = query.value.trim().toLowerCase();
  return getShortcuts(props.grid, isMac.value ? "⌘" : "Ctrl")
    .map((group) => ({
      ...group,
      shortcuts: group.shortcuts.filter(({ keys, description }) =>
        `${description} ${keys.join(" ")}`.toLowerCase().includes(text),
      ),
    }))
    .filter((group) => group.shortcuts.length);
});

useEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key !== "/" || !(event.ctrlKey || event.metaKey)) return;
  event.preventDefault();
  // A held key repeats, and would open and close the dialog over and over.
  if (!event.repeat) open.value = !open.value;
});

watch(open, () => (query.value = ""));
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <slot>
        <Button variant="outline" size="icon-sm" aria-label="Keyboard shortcuts">
          <KeyboardIcon />
        </Button>
      </slot>
    </DialogTrigger>
    <DialogContent
      data-slot="data-grid-keyboard-shortcuts"
      :class="cn(popupMotion(disableAnimation), props.class)"
    >
      <DialogHeader>
        <DialogTitle>Keyboard shortcuts</DialogTitle>
        <DialogDescription>They work while the grid has focus.</DialogDescription>
      </DialogHeader>
      <Input
        v-model="query"
        type="search"
        placeholder="Search shortcuts"
        aria-label="Search shortcuts"
      />
      <ScrollArea
        class="flex max-h-96 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
      >
        <div class="flex flex-col gap-6 pe-3">
          <!-- Always in the DOM, so screen readers hear the text when it arrives. -->
          <p
            role="status"
            :class="groups.length ? 'sr-only' : 'text-muted-foreground py-6 text-center text-xs'"
          >
            {{ groups.length ? "" : "No shortcuts found" }}
          </p>
          <section v-for="group in groups" :key="group.title" class="flex flex-col gap-1">
            <h3 class="text-muted-foreground text-xs font-medium">{{ group.title }}</h3>
            <dl
              class="bg-muted/40 **:data-[slot=kbd]:bg-background flex flex-col gap-1 rounded-xl p-2"
            >
              <div
                v-for="shortcut in group.shortcuts"
                :key="shortcut.description"
                class="flex items-center justify-between gap-4 rounded-xl p-2 text-sm"
              >
                <dt>{{ shortcut.description }}</dt>
                <dd>
                  <KbdGroup dir="ltr">
                    <Kbd v-for="key in shortcut.keys" :key="key">{{ key }}</Kbd>
                  </KbdGroup>
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </ScrollArea>
    </DialogContent>
  </Dialog>
</template>
