<script setup lang="ts">
import { BadgeCheckIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import type { HTMLAttributes } from "vue";

import { injectFileUploadItemContext } from "../file-upload";

const props = withDefaults(
  defineProps<{
    /** The accessible name. */
    label?: string;
    class?: HTMLAttributes["class"];
  }>(),
  {
    label: "From saved files",
  },
);

const { state } = injectFileUploadItemContext();
</script>

<template>
  <span
    v-if="state.saved"
    role="img"
    :aria-label="label"
    :title="label"
    data-slot="file-library-badge"
    :class="cn('inline-flex shrink-0 text-primary [&>svg]:size-4', props.class)"
  >
    <slot>
      <!-- Fill the slot to show your own logo. -->
      <BadgeCheckIcon aria-hidden="true" />
    </slot>
  </span>
</template>
