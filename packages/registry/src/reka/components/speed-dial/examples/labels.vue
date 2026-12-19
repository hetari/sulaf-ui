<script setup lang="ts">
import { CopyIcon, HeartIcon, PlusIcon, Share2Icon } from "@lucide/vue";
import type { SpeedDialProps } from "@sulaf/registry/reka/components/speed-dial";
import { toast } from "vue-sonner";

const props = withDefaults(defineProps<SpeedDialProps>(), {
  side: "top",
  activationMode: "hover",
});
</script>

<template>
  <div class="flex h-72 w-full items-center justify-end pe-16">
    <SpeedDial
      :default-open="props.defaultOpen"
      :side="props.side"
      :activation-mode="props.activationMode"
      :delay="props.delay"
      :disabled="props.disabled"
      :disable-animation="props.disableAnimation"
    >
      <SpeedDialContent>
        <SpeedDialItem>
          <SpeedDialLabel>Share</SpeedDialLabel>
          <SpeedDialAction @select="toast('Shared', { id: 'share' })"
            ><Share2Icon
          /></SpeedDialAction>
        </SpeedDialItem>
        <SpeedDialItem>
          <SpeedDialLabel>Copy link</SpeedDialLabel>
          <SpeedDialAction @select="toast('Link copied', { id: 'copy' })"
            ><CopyIcon
          /></SpeedDialAction>
        </SpeedDialItem>
        <SpeedDialItem>
          <SpeedDialLabel>Like</SpeedDialLabel>
          <SpeedDialAction @select="toast('Liked', { id: 'like' })"><HeartIcon /></SpeedDialAction>
        </SpeedDialItem>
      </SpeedDialContent>
      <SpeedDialTrigger v-slot="{ open }" aria-label="Actions">
        <PlusIcon
          :class="[
            !props.disableAnimation &&
              'motion-safe:transition-[rotate] motion-safe:duration-[240ms] motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
            open && 'rotate-45',
          ]"
        />
      </SpeedDialTrigger>
    </SpeedDial>
  </div>
</template>
