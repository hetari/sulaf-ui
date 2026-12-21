<script setup lang="ts">
import { Command } from "@sulaf/ui/components/ui/command";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import type { ListboxRootEmits } from "reka-ui";
import { useForwardPropsEmits } from "reka-ui";
import { computed, toRef, watch } from "vue";

import CommandStackSearch from "./CommandStackSearch.vue";
import { DEFAULT_ROOT_PAGE, provideCommandStackContext } from "./context";
import type { CommandStackProps, CommandStackValue } from "./types";
import { useCommandStackState } from "./useCommandStackState";

const props = withDefaults(defineProps<CommandStackProps>(), {
  highlightOnHover: true,
  showBreadcrumb: false,
});
const emits = defineEmits<Omit<ListboxRootEmits, "update:modelValue">>();

const value = defineModel<CommandStackValue>({ default: () => ({}) });
const pages = defineModel<string[]>("pages", { default: () => [DEFAULT_ROOT_PAGE] });
const search = defineModel<string>("search", { default: "" });

const forwarded = useForwardPropsEmits(
  reactiveOmit(props, "class", "showBreadcrumb", "disableAnimation"),
  emits,
);

const context = useCommandStackState(
  pages,
  value,
  search,
  toRef(props, "showBreadcrumb"),
  toRef(props, "disableAnimation"),
);
provideCommandStackContext(context);

const announcement = computed(() =>
  context.isNested.value
    ? (context.pageData.get(context.activePage.value)?.label ?? context.activePage.value)
    : undefined,
);

// A new page starts with an empty search.
watch(context.activePage, () => {
  search.value = "";
});

// Backspace in the empty command input goes back one page. Other fields keep their Backspace.
function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.key !== "Backspace") return;
  const { slot } = (event.target as HTMLElement).dataset;
  if (slot === "command-stack-input" && !search.value && context.isNested.value) {
    event.preventDefault();
    context.popPage();
  }
}
</script>

<template>
  <Command
    v-bind="forwarded"
    data-slot="command-stack"
    :class="cn('h-auto rounded-lg', props.class)"
    @keydown="onKeydown"
  >
    <CommandStackSearch />
    <slot />
    <span aria-live="polite" class="sr-only">{{ announcement }}</span>
  </Command>
</template>
