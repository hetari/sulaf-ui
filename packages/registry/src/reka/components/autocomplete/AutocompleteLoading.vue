<script setup lang="ts">
import { Spinner } from "@sulaf/ui/components/ui/spinner";
import { cn } from "@sulaf/ui/lib/utils";
import type { HTMLAttributes } from "vue";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();
</script>

<template>
  <div
    role="status"
    data-slot="autocomplete-loading"
    :class="cn('flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground', props.class)"
  >
    <slot>
      <Spinner aria-hidden="true" class="size-3.5" />
      <span>Loading...</span>
    </slot>
  </div>
</template>
