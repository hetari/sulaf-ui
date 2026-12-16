<script setup lang="ts">
import { SearchIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxFilter, useForwardPropsEmits } from "reka-ui";

import type { ListboxFilterEmits, ListboxFilterProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = defineProps<ListboxFilterProps>();
const emits = defineEmits<ListboxFilterEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
</script>

<template>
  <div data-slot="listbox-filter-wrapper" class="flex h-9 items-center gap-2 border-b px-3">
    <SearchIcon class="size-4 shrink-0 opacity-50" aria-hidden="true" />
    <ListboxFilter
      v-slot="slotProps"
      v-bind="{ ...forwarded, ...$attrs }"
      data-slot="listbox-filter"
      :class="
        cn(
          'placeholder:text-muted-foreground flex h-9 w-full bg-transparent text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
          props.class,
        )
      "
    >
      <slot v-bind="slotProps" />
    </ListboxFilter>
  </div>
</template>
