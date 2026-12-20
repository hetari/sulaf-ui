<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { watchImmediate } from "@vueuse/core";
import { computed, nextTick, toRaw, useTemplateRef } from "vue";

import { getFileKey, injectFileUploadContext } from "../file-upload";
import FileLibraryItem from "./FileLibraryItem.vue";
import { CHIP_TRANSITION, release } from "./motion";
import type { FileLibraryEntry, FileLibraryProps } from "./types";
import { useFileLibrary } from "./useFileLibrary";

const props = withDefaults(defineProps<FileLibraryProps>(), {
  storageKey: "default",
  duration: 7 * 24 * 60 * 60 * 1000,
});
defineSlots<{
  /** A mark after the size. Empty by default. */
  badge?: (props: { entry: FileLibraryEntry }) => unknown;
  /** The heading. */
  title?: () => unknown;
  /** The text with no saved files. */
  empty?: () => unknown;
  /** The text of the delete all button. */
  clear?: () => unknown;
}>();

const { files, states, uploads, disabled, animated, dragged, addSaved } = injectFileUploadContext();
const library = useFileLibrary(
  () => props.storageKey,
  () => props.duration,
);

// A file is saved when the server has it, or at once when there is no upload.
const ready = computed(() =>
  files.value.filter((file) => {
    const state = states.get(file);
    return state && !state.saved && (!uploads.value || state.status === "success");
  }),
);
watchImmediate(ready, (list, previous) => {
  for (const file of list) {
    if (previous?.includes(file)) continue;
    void library.save(file, uploads.value, toRaw(states.get(file)?.result));
  }
});

const chosen = computed(() => new Set(files.value.map(getFileKey)));

// The button leaves with the focus on it, so move the focus to the next control.
const section = useTemplateRef("section");
async function forget(ids?: string[]) {
  const buttons = () =>
    Array.from(
      section.value?.querySelectorAll<HTMLElement>("[data-slot=file-library-delete]") ?? [],
    ).filter((element) => !element.closest("[inert]"));
  const index = buttons().indexOf(document.activeElement as HTMLElement);
  const focused = section.value?.contains(document.activeElement);

  await library.forget(ids);
  await nextTick();
  if (!focused) return;

  const rest = buttons();
  const next =
    rest[Math.min(Math.max(index, 0), rest.length - 1)] ??
    section.value
      ?.closest("[data-slot=file-upload]")
      ?.querySelector<HTMLElement>("[data-slot=file-upload-trigger]");
  next?.focus();
}

function onDragStart(event: DragEvent, entry: FileLibraryEntry) {
  dragged.value = entry;
  // Firefox starts a drag only when it carries data.
  event.dataTransfer?.setData("text/plain", entry.file.name);
}
</script>

<template>
  <!-- A group, not a region: a page can hold several libraries, and landmarks must be unique. -->
  <section
    ref="section"
    role="group"
    data-slot="file-library"
    aria-label="Saved files"
    :class="cn('flex flex-col items-center gap-2 p-3', props.class)"
  >
    <div class="flex items-center gap-2">
      <span class="text-xs text-muted-foreground">
        <slot name="title">Saved files</slot>
      </span>
      <Button
        v-if="library.files.value.length"
        type="button"
        variant="ghost"
        size="xs"
        class="text-muted-foreground"
        :disabled="disabled"
        @click="forget()"
      >
        <slot name="clear">Delete all</slot>
      </Button>
    </div>
    <!-- The line keeps its space while the saved files load, and shows only if there are none. -->
    <p
      v-if="!library.files.value.length"
      :class="cn('text-xs text-muted-foreground', !library.loaded.value && 'invisible')"
    >
      <slot name="empty">Files you add show here</slot>
    </p>
    <TransitionGroup
      tag="ul"
      name="file-library"
      v-bind="CHIP_TRANSITION"
      :css="animated"
      class="relative flex w-full flex-wrap justify-center gap-2 empty:hidden"
      @before-leave="release($event, library.files.value.length > 0)"
    >
      <FileLibraryItem
        v-for="entry in library.files.value"
        :key="entry.id"
        :entry="entry"
        :added="chosen.has(getFileKey(entry.file))"
        :disabled="disabled"
        @add="addSaved(entry)"
        @forget="forget([entry.id])"
        @dragstart="onDragStart($event, entry)"
        @dragend="dragged = null"
      >
        <template v-if="$slots.badge" #badge><slot name="badge" :entry="entry" /></template>
      </FileLibraryItem>
    </TransitionGroup>
  </section>
</template>
