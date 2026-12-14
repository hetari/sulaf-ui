<script setup lang="ts">
import type { ShowMoreButtonProps, ShowMoreProps } from "@sulaf/registry/reka/components/show-more";
import { useCloned } from "@vueuse/core";

type DemoProps = Pick<ShowMoreProps, "threshold" | "fade" | "collapsible" | "disabled"> &
  Pick<ShowMoreButtonProps, "variant" | "size"> & {
    /** Start open. The button above changes it. */
    open?: boolean;
    /** Seconds the height change takes. @preview min=0 max=2 step=0.05 */
    duration?: number;
    ease?: "linear" | "easeIn" | "easeOut" | "easeInOut" | "backOut";
  };

const props = withDefaults(defineProps<DemoProps>(), {
  open: false,
  threshold: 3,
  fade: true,
  collapsible: true,
  disabled: false,
  variant: "ghost",
  size: "sm",
  duration: 0.35,
  ease: "easeInOut",
});

const { cloned: value } = useCloned(() => (props.open ? "notes" : undefined));
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-start gap-4">
    <Button variant="outline" @click="value = value ? undefined : 'notes'">
      {{ value ? "Close from outside" : "Open from outside" }}
    </Button>

    <!-- `collapsible` is read only at start, so a change restarts the preview. -->
    <ShowMore
      :key="String(props.collapsible)"
      v-model="value"
      :threshold="props.threshold"
      :fade="props.fade"
      :collapsible="props.collapsible"
      :disabled="props.disabled"
      :animation="{ duration: props.duration, ease: props.ease }"
    >
      <ShowMoreItem v-slot="{ open: expanded }" value="notes">
        <ShowMoreContent class="text-sm leading-6 text-muted-foreground">
          <p>
            This release adds keyboard support to every menu, fixes the focus ring in dark mode and
            makes long lists scroll without jumps. It also removes two old props that had no effect.
            Read the upgrade notes before you move a large project to this version.
          </p>
        </ShowMoreContent>
        <ShowMoreButton :variant="props.variant" :size="props.size" class="mt-2">
          {{ expanded ? "Show less" : "Show more" }}
        </ShowMoreButton>
      </ShowMoreItem>
    </ShowMore>
  </div>
</template>
