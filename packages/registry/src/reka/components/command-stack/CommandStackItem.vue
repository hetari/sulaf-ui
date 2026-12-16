<script setup lang="ts">
import { Check, ChevronRight } from "@lucide/vue";
import {
  CommandItem,
  provideCommandGroupContext,
  useCommandGroup,
} from "@sulaf/ui/components/ui/command";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { ListboxItemEmits } from "reka-ui";
import { useForwardPropsEmits } from "reka-ui";
import { computed } from "vue";

import { injectCommandStackContext, injectCommandStackPageContext } from "./context";
import type { CommandStackItemProps } from "./types";

const props = defineProps<CommandStackItemProps>();
const emits = defineEmits<ListboxItemEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "page"), emits);

const { value, pushPage, selectItem } = injectCommandStackContext();
const pageContext = injectCommandStackPageContext(null);

// `CommandItem` throws without a group, so an item outside one gets an empty group.
if (!useCommandGroup(null)) provideCommandGroupContext({});

// An item is checkable when its page has a `selectionMode` and the item has a string value.
const mode = computed(() => (props.page ? undefined : pageContext?.selectionMode.value));
const itemValue = computed(() => (typeof props.value === "string" ? props.value : undefined));
const checkable = computed(() =>
  Boolean(mode.value && pageContext && itemValue.value !== undefined),
);
const checked = computed(
  () =>
    checkable.value && (value.value[pageContext!.value] ?? []).includes(itemValue.value as string),
);

function onSelect(event: Event) {
  if (event.defaultPrevented) return;
  if (props.page) pushPage(props.page);
  else if (checkable.value) selectItem(pageContext!.value, itemValue.value!, mode.value!);
}
</script>

<template>
  <CommandItem
    v-bind="forwarded"
    data-slot="command-stack-item"
    :data-checked="checkable ? checked : undefined"
    :class="cn('rounded-md', props.class)"
    @select="onSelect"
    @mousedown.prevent
  >
    <slot />
    <template v-if="checkable">
      <Check v-if="checked" class="ms-auto" aria-hidden="true" />
      <span v-if="checked" class="sr-only">, checked</span>
    </template>
    <ChevronRight
      v-if="page"
      data-slot="command-stack-item-indicator"
      class="text-muted-foreground ms-auto rtl:rotate-180"
      aria-hidden="true"
    />
  </CommandItem>
</template>
