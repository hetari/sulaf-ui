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
import { computed, useId, useTemplateRef, watch } from "vue";

import { injectCommandStackContext, injectCommandStackPageContext } from "./context";
import type { CommandStackItemProps } from "./types";

const props = defineProps<CommandStackItemProps>();
const emits = defineEmits<ListboxItemEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "page", "keywords"), emits);

// The listbox needs a value on every item.
const fallbackValue = useId();

const { value, pushPage, selectItem, enter } = injectCommandStackContext();
const pageContext = injectCommandStackPageContext(null);

// `CommandItem` throws without a group, so an item outside one gets an empty group.
if (!useCommandGroup(null)) provideCommandGroupContext({});

// An item is checkable when its page has a `selectionMode` and the item has a string value.
const pageId = pageContext?.value;
const mode = computed(() => (props.page ? undefined : pageContext?.selectionMode.value));
const checkable = computed(() => Boolean(mode.value && typeof props.value === "string"));
const checked = computed(
  () => checkable.value && (value.value[pageId!] ?? []).includes(props.value as string),
);

const check = useTemplateRef("check");
watch(checked, () => enter(check.value, { scale: 0.9 }), { flush: "post" });

function onSelect(event: Event) {
  if (event.defaultPrevented) return;
  if (props.page) pushPage(props.page);
  else if (checkable.value) selectItem(pageId!, props.value as string, mode.value!);
}
</script>

<template>
  <CommandItem
    v-bind="forwarded"
    :value="props.value ?? page ?? fallbackValue"
    data-slot="command-stack-item"
    :data-checked="checkable ? checked : undefined"
    :class="cn('rounded-md', props.class)"
    @select="onSelect"
    @mousedown.prevent
  >
    <slot />
    <!-- `Command` filters by the text of the item, so hidden keywords match. -->
    <span v-if="keywords?.length" hidden>{{ keywords.join(" ") }}</span>
    <template v-if="checked">
      <span ref="check" class="ms-auto" aria-hidden="true"><Check /></span>
      <span class="sr-only">, checked</span>
    </template>
    <ChevronRight
      v-if="page"
      data-slot="command-stack-item-indicator"
      class="text-muted-foreground ms-auto rtl:rotate-180 [[data-slot$=shortcut]~&]:ms-0"
      aria-hidden="true"
    />
  </CommandItem>
</template>
