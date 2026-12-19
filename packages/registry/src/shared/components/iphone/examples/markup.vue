<script setup lang="ts">
import { BellIcon, CameraIcon, ImageIcon } from "@lucide/vue";
import type { IphoneProps } from "@sulaf/registry/shared/components/iphone";
import { reactiveOmit } from "@vueuse/core";

const props = withDefaults(
  defineProps<
    IphoneProps & {
      /** Widest the phone gets, in pixels. @preview min=160 max=400 step=10 */
      width?: number;
    }
  >(),
  { width: 280 },
);
const iphone = reactiveOmit(props, "width");

const rows = [
  { icon: CameraIcon, title: "Morning walk", meta: "12 new photos" },
  { icon: ImageIcon, title: "Shared album", meta: "Sara added a cover" },
  { icon: BellIcon, title: "Reminder", meta: "Back up your library" },
];
</script>

<template>
  <Iphone v-bind="iphone" :style="{ maxWidth: `${props.width}px` }">
    <!-- The slot wins over the media props, so it steps aside when one is set. -->
    <template v-if="!props.src && !props.videoSrc" #default>
      <div class="flex h-full flex-col gap-3 px-3 pt-[16cqw] pb-4">
        <h3 class="px-2 text-xl font-medium">Today</h3>

        <ul class="flex flex-col gap-1 rounded-xl bg-muted/40 p-1">
          <li v-for="row in rows" :key="row.title" class="flex items-center gap-3 rounded-xl p-2">
            <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
              <component :is="row.icon" class="size-5" />
            </div>
            <div class="min-w-0">
              <p class="truncate text-sm font-medium">{{ row.title }}</p>
              <p class="truncate text-xs text-muted-foreground">{{ row.meta }}</p>
            </div>
          </li>
        </ul>

        <Button class="mt-auto">Add photos</Button>
      </div>
    </template>
  </Iphone>
</template>
