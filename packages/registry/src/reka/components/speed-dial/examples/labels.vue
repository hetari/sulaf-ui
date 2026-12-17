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
    >
      <SpeedDialContent>
        <SpeedDialItem>
          <SpeedDialLabel>Share</SpeedDialLabel>
          <SpeedDialAction @select="toast('Shared')"><Share2Icon /></SpeedDialAction>
        </SpeedDialItem>
        <SpeedDialItem>
          <SpeedDialLabel>Copy link</SpeedDialLabel>
          <SpeedDialAction @select="toast('Link copied')"><CopyIcon /></SpeedDialAction>
        </SpeedDialItem>
        <SpeedDialItem>
          <SpeedDialLabel>Like</SpeedDialLabel>
          <SpeedDialAction @select="toast('Liked')"><HeartIcon /></SpeedDialAction>
        </SpeedDialItem>
      </SpeedDialContent>
      <SpeedDialTrigger v-slot="{ open }" aria-label="Actions">
        <PlusIcon class="transition-transform duration-200" :class="open && 'rotate-45'" />
      </SpeedDialTrigger>
    </SpeedDial>
  </div>
</template>
