<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import {
  reactiveOmit,
  tryOnMounted,
  unrefElement,
  useLiveAnnouncer,
  useMutationObserver,
} from "@vueuse/core";
import { Primitive } from "reka-ui";
import { useTemplateRef } from "vue";

import type { ActionBarSelectionProps } from "./types";

const props = defineProps<ActionBarSelectionProps>();
const forwarded = reactiveOmit(props, "class");

// Screen readers miss a live region that appears with its text, so the text goes to a shared one.
const selection = useTemplateRef("selection");
const { polite } = useLiveAnnouncer();
const announce = () => polite(unrefElement(selection)?.textContent?.trim() ?? "");

tryOnMounted(announce);
useMutationObserver(selection, announce, { childList: true, characterData: true, subtree: true });
</script>

<template>
  <Primitive
    ref="selection"
    v-bind="forwarded"
    data-slot="action-bar-selection"
    :class="
      cn(
        'flex items-center justify-between gap-1.5 rounded-full bg-muted/60 py-1 ps-3 pe-1 text-sm font-medium tabular-nums',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
