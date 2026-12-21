<script setup lang="ts">
import { Badge } from "@sulaf/ui/components/ui/badge";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { BorderBeam } from "../border-beam";
import AnnouncementAscii from "./AnnouncementAscii.vue";
import { provideAnnouncementContext } from "./context";
import type { AnnouncementEmits, AnnouncementProps } from "./types";

const props = withDefaults(defineProps<AnnouncementProps>(), {
  as: "div",
  variant: "outline",
  open: undefined,
  beamColor: undefined,
  ascii: false,
  disableAnimation: false,
});
defineEmits<AnnouncementEmits>();
defineSlots<{
  /** The parts of the announcement. */
  default?: () => unknown;
}>();

const banner = computed(() => props.variant === "banner");
// Both of these fill with the primary color, so the parts on them change their colors.
const filled = computed(() => banner.value || props.variant === "default");

// `default: undefined` stops Vue from turning an absent `open` into `false`.
const open = defineModel<boolean | undefined>("open", { default: undefined });

provideAnnouncementContext({
  disableAnimation: computed(() => props.disableAnimation),
  close: () => (open.value = false),
});
</script>

<template>
  <Badge
    v-if="open !== false"
    :as="props.as"
    :as-child="props.asChild"
    :variant="props.variant === 'banner' ? 'default' : props.variant"
    data-slot="announcement"
    :data-variant="props.variant"
    :data-filled="filled || undefined"
    :class="
      cn(
        'group/announcement relative isolate min-h-10 max-w-full justify-start gap-2.5 overflow-visible px-4 py-1 text-sm font-normal whitespace-normal shadow-xs has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50 has-data-[slot=announcement-close]:pe-1.5 has-data-[slot=announcement-media]:ps-1.5 has-data-[slot=announcement-tag]:ps-1.5',
        props.variant === 'outline' && 'bg-card',
        filled &&
          '*:data-[slot=announcement-tag]:bg-background *:data-[slot=announcement-tag]:text-foreground',
        banner &&
          'min-h-11 w-full max-w-none shrink-0 justify-center rounded-none border-0 px-12 text-center shadow-none has-data-[slot=announcement-close]:pe-12 has-data-[slot=announcement-media]:ps-12 has-data-[slot=announcement-tag]:ps-12 *:data-[slot=announcement-close]:absolute *:data-[slot=announcement-close]:end-2',
        props.class,
      )
    "
  >
    <AnnouncementAscii v-if="props.ascii" :cell-size="8" />
    <slot />
    <BorderBeam
      v-if="!props.disableAnimation && !banner"
      as="span"
      aria-hidden="true"
      :color="props.beamColor ?? (filled ? 'var(--primary-foreground)' : 'var(--foreground)')"
      :length="22"
      class="pointer-events-none absolute -inset-px rounded-full"
    />
  </Badge>
</template>
