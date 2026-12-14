<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import type { ShowMoreButtonProps, ShowMoreProps } from "@sulaf/registry/reka/components/show-more";

type DemoProps = Pick<ShowMoreProps, "threshold" | "fade" | "collapsible" | "disabled"> &
  Pick<ShowMoreButtonProps, "variant" | "size"> & {
    /** Seconds the height change takes. @preview min=0 max=2 step=0.05 */
    duration?: number;
    ease?: "linear" | "easeIn" | "easeOut" | "easeInOut" | "backOut";
  };

const props = withDefaults(defineProps<DemoProps>(), {
  threshold: 3,
  fade: true,
  collapsible: true,
  disabled: false,
  variant: "outline",
  size: "sm",
  duration: 0.35,
  ease: "easeInOut",
});
</script>

<template>
  <!-- Drag the corner of the box: the button hides when all the text fits. -->
  <div class="w-full max-w-md resize-x overflow-hidden rounded-lg border p-4">
    <!-- `collapsible` is read only at start, so a change restarts the preview. -->
    <ShowMore
      :key="String(props.collapsible)"
      :threshold="props.threshold"
      :fade="props.fade"
      :collapsible="props.collapsible"
      :disabled="props.disabled"
      :animation="{ duration: props.duration, ease: props.ease }"
    >
      <ShowMoreItem v-slot="{ open }" value="about">
        <ShowMoreContent class="text-sm leading-6 text-muted-foreground">
          <p>
            Sulaf is a registry of Vue components that you copy into your project. The code is yours
            after you install it, so you can change the styles, the markup and the behaviour. Each
            item builds on Reka UI and shadcn-vue, and uses the colors of your theme.
          </p>
        </ShowMoreContent>
        <ShowMoreButton :variant="props.variant" :size="props.size" class="mt-3">
          {{ open ? "Show less" : "Show more" }}
          <ChevronDownIcon :class="open && 'rotate-180'" />
        </ShowMoreButton>
      </ShowMoreItem>
    </ShowMore>
  </div>
</template>
