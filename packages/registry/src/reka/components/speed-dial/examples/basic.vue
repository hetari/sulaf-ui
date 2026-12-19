<script setup lang="ts">
import { CopyIcon, HeartIcon, PlusIcon, Share2Icon } from "@lucide/vue";
import type {
  SpeedDialContentProps,
  SpeedDialProps,
  SpeedDialTriggerProps,
} from "@sulaf/registry/reka/components/speed-dial";
import { reactivePick } from "@vueuse/core";
import { toast } from "vue-sonner";

type DemoProps = SpeedDialProps & SpeedDialContentProps & Pick<SpeedDialTriggerProps, "variant">;

const props = withDefaults(defineProps<DemoProps>(), {
  side: "top",
  activationMode: "click",
  delay: 150,
  offset: 8,
  gap: 8,
  stagger: 50,
  variant: "default",
});

const contentProps = reactivePick(props, "offset", "gap", "stagger");
</script>

<template>
  <div class="flex h-72 w-full items-center justify-center">
    <SpeedDial
      :default-open="props.defaultOpen"
      :side="props.side"
      :activation-mode="props.activationMode"
      :delay="props.delay"
      :disabled="props.disabled"
      :disable-animation="props.disableAnimation"
    >
      <SpeedDialContent v-bind="contentProps">
        <SpeedDialItem>
          <SpeedDialAction aria-label="Share" @select="toast('Shared', { id: 'share' })"
            ><Share2Icon
          /></SpeedDialAction>
        </SpeedDialItem>
        <SpeedDialItem>
          <SpeedDialAction aria-label="Copy link" @select="toast('Link copied', { id: 'copy' })"
            ><CopyIcon
          /></SpeedDialAction>
        </SpeedDialItem>
        <SpeedDialItem>
          <SpeedDialAction aria-label="Like" @select="toast('Liked', { id: 'like' })"
            ><HeartIcon
          /></SpeedDialAction>
        </SpeedDialItem>
      </SpeedDialContent>
      <SpeedDialTrigger v-slot="{ open }" :variant="props.variant" aria-label="Actions">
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
