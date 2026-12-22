<script setup lang="ts">
import { ImageIcon, Trash2Icon } from "@lucide/vue";
import type { MarqueeSelectProps } from "@sulaf/registry/reka/components/marquee-select";
import { useCached } from "@vueuse/core";
import { computed, nextTick, ref, useTemplateRef } from "vue";
import { toast } from "vue-sonner";

// The panel does not read Reka's props, so the demo lists the ones to change.
const props = withDefaults(
  defineProps<
    MarqueeSelectProps & {
      orientation?: "horizontal" | "vertical";
      selectionBehavior?: "toggle" | "replace";
      disabled?: boolean;
      loop?: boolean;
      highlightOnHover?: boolean;
      keepFocusOnValueChange?: boolean;
      max?: number;
    }
  >(),
  {
    orientation: "horizontal",
    multiple: true,
    selectionBehavior: "replace",
    intersect: "touch",
    threshold: 4,
    max: 0,
    disabled: false,
    loop: false,
    highlightOnHover: false,
    keepFocusOnValueChange: true,
    disableAnimation: false,
  },
);

const photos = ref(Array.from({ length: 9 }, (_, i) => `Photo ${i + 1}`));
const selected = ref<string[]>([]);
// Keeps the last count while the bar fades out.
const count = useCached(
  computed(() => selected.value.length),
  (next) => next === 0,
);

const root = useTemplateRef("root");

// `ActionBarSelection` reads the count, so the list only says when the selection is cleared.
const announcement = (total: number) => (total ? "" : "Selection cleared");

// Delete at once and offer the way back, so there is nothing to confirm.
async function remove() {
  const before = photos.value;
  const removed = selected.value.length;
  photos.value = before.filter((photo) => !selected.value.includes(photo));
  selected.value = [];
  toast(`${removed} ${removed === 1 ? "photo" : "photos"} deleted`, {
    duration: 6000,
    action: { label: "Undo", onClick: () => (photos.value = before) },
  });
  // The bar closes and the focused photo can be gone, so focus goes back to the list.
  await nextTick();
  const next =
    root.value?.querySelector<HTMLElement>("[role=option]") ??
    root.value?.querySelector<HTMLElement>("[role=listbox]");
  next?.focus();
}
</script>

<template>
  <div ref="root" class="w-full max-w-sm">
    <MarqueeSelect v-bind="props" v-model="selected" :announcement="announcement">
      <MarqueeSelectContent aria-label="Photos" class="grid grid-cols-3 gap-3">
        <MarqueeSelectItem
          v-for="photo in photos"
          :key="photo"
          :value="photo"
          class="flex aspect-square flex-col items-center justify-center gap-2"
        >
          <ImageIcon aria-hidden="true" class="text-muted-foreground size-6" />
          <span class="text-xs">{{ photo }}</span>
        </MarqueeSelectItem>
      </MarqueeSelectContent>
      <p v-if="!photos.length" class="text-muted-foreground px-3 pb-3 text-center text-xs">
        No photos
      </p>
    </MarqueeSelect>
    <ActionBar
      :open="selected.length > 0"
      :disable-animation="props.disableAnimation"
      @update:open="selected = []"
    >
      <ActionBarSelection>
        <span>{{ count }} selected</span>
        <ActionBarSeparator class="h-4" />
        <ActionBarClose />
      </ActionBarSelection>
      <ActionBarSeparator />
      <ActionBarGroup>
        <ActionBarItem variant="destructive" @select="remove"><Trash2Icon /> Delete</ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>
