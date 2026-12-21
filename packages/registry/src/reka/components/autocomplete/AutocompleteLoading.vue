<script setup lang="ts">
import { Spinner } from "@sulaf/ui/components/ui/spinner";
import { cn } from "@sulaf/ui/lib/utils";
import type { HTMLAttributes } from "vue";

import { useAutocompleteContext } from "./context";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();

// `null`: the message also works outside `Autocomplete`.
const context = useAutocompleteContext(null);
</script>

<template>
  <div
    role="status"
    data-slot="autocomplete-loading"
    :class="
      cn(
        'flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground',
        !context?.disableAnimation.value &&
          'transition-opacity duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:opacity-0',
        props.class,
      )
    "
  >
    <Spinner
      aria-hidden="true"
      :class="
        cn(
          'size-3.5',
          context?.disableAnimation.value ? 'animate-none' : 'motion-reduce:animate-pulse',
        )
      "
    />
    <slot>Loading...</slot>
  </div>
</template>
