<script setup lang="ts">
import { Badge } from "@sulaf/ui/components/ui/badge";
import { cn } from "@sulaf/ui/lib/utils";
import { computed, nextTick } from "vue";

import AnnouncementAscii from "./AnnouncementAscii.vue";
import { provideAnnouncementContext } from "./context";
import type { AnnouncementEmits, AnnouncementProps } from "./types";

const props = withDefaults(defineProps<AnnouncementProps>(), {
  as: "div",
  variant: "outline",
  ascii: false,
  disableAnimation: false,
});
defineEmits<AnnouncementEmits>();
defineSlots<{
  /** The parts of the announcement. */
  default?: () => unknown;
}>();

const banner = computed(() => props.variant === "banner");
// These have a strong fill, so the parts on them take its text color.
const filled = computed(
  () => banner.value || props.variant === "default" || props.variant === "destructive",
);

// `default: undefined` stops Vue from turning an absent `open` into `false`.
const open = defineModel<boolean | undefined>("open", { default: undefined });

const FOCUSABLE =
  "a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]";

/** The tab stop that follows `root` on the page, or else the one before it. */
function neighborOf(root: Element) {
  const stops = Array.from(root.ownerDocument.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !root.contains(element) &&
      !element.contains(root) &&
      !element.closest("[inert]") &&
      (element.checkVisibility?.({ visibilityProperty: true }) ?? true),
  );
  const next = stops.find(
    (element) => root.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
  );
  return next ?? stops[stops.length - 1];
}

// The focused close button leaves with the announcement, which would drop focus on `body`.
async function close(event?: Event) {
  const root = (event?.currentTarget as Element | null)?.closest('[data-slot="announcement"]');
  const target = root?.contains(root.ownerDocument.activeElement) ? neighborOf(root) : undefined;
  open.value = false;
  await nextTick();
  // A parent that holds `open` may keep the announcement, and then focus stays where it is.
  if (!root?.isConnected) target?.focus();
}

provideAnnouncementContext({
  disableAnimation: computed(() => props.disableAnimation),
  close,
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
        'group/announcement relative isolate min-h-10 max-w-full pointer-coarse:min-h-11 justify-start gap-2.5 overflow-visible px-4 py-1 text-sm font-normal whitespace-normal has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50 has-data-[slot=announcement-close]:pe-1.5 has-data-[slot=announcement-media]:ps-1.5 has-data-[slot=announcement-tag]:ps-1.5',
        props.variant === 'outline' && 'bg-card',
        filled &&
          '*:data-[slot=announcement-tag]:bg-background *:data-[slot=announcement-tag]:text-foreground',
        banner &&
          'min-h-11 w-full max-w-none shrink-0 focus-visible:ring-current/80 focus-visible:ring-inset has-[a:focus-visible]:ring-current/80 has-[a:focus-visible]:ring-inset justify-center rounded-none border-0 px-12 text-center has-data-[slot=announcement-close]:pe-12 has-data-[slot=announcement-media]:ps-12 has-data-[slot=announcement-tag]:ps-12 *:data-[slot=announcement-close]:absolute *:data-[slot=announcement-close]:end-2',
        props.class,
      )
    "
  >
    <!-- With `asChild`, the first child becomes the root, so the canvas cannot come before it. -->
    <AnnouncementAscii v-if="props.ascii && !props.asChild" :cell-size="8" />
    <slot />
  </Badge>
</template>
