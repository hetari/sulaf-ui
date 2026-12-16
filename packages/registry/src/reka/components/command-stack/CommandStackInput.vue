<script setup lang="ts">
import { ChevronLeft, Search } from "@lucide/vue";
import { InputGroup, InputGroupAddon, InputGroupButton } from "@sulaf/ui/components/ui/input-group";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxFilter, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectCommandStackContext } from "./context";
import type { CommandStackInputProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<CommandStackInputProps>(), { variant: "default" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "placeholder"));

const { search, isNested, activePage, pageData, popPage } = injectCommandStackContext();

const placeholder = computed(
  () => pageData.get(activePage.value)?.placeholder ?? props.placeholder,
);

// Keeps the focus in the input when you press the back button.
function keepFocus(event: PointerEvent) {
  event.preventDefault();
}
</script>

<template>
  <div
    v-if="variant === 'line'"
    data-slot="command-stack-input-wrapper"
    data-variant="line"
    class="mx-1 mt-1 mb-1 flex h-9 items-center gap-2 border-b px-2.5"
  >
    <button
      v-if="isNested"
      type="button"
      aria-label="Back"
      data-slot="command-stack-back"
      class="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring/50 -m-1 flex size-6 shrink-0 items-center justify-center rounded-md outline-hidden focus-visible:ring-2"
      @pointerdown="keepFocus"
      @click="popPage"
    >
      <ChevronLeft class="size-4 rtl:rotate-180" />
    </button>
    <Search v-else class="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
    <ListboxFilter
      v-bind="{ ...forwarded, ...$attrs }"
      v-model="search"
      data-slot="command-stack-input"
      auto-focus
      :placeholder="placeholder"
      :class="
        cn(
          'placeholder:text-muted-foreground h-full w-full bg-transparent text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
          props.class,
        )
      "
    />
  </div>

  <div v-else data-slot="command-stack-input-wrapper" data-variant="default" class="p-1 pb-0">
    <InputGroup
      class="bg-input/30 border-input/30 has-[[data-slot=command-stack-input]:focus-visible]:border-ring has-[[data-slot=command-stack-input]:focus-visible]:ring-ring/50 h-8 rounded-lg shadow-none has-[[data-slot=command-stack-input]:focus-visible]:ring-3"
    >
      <ListboxFilter
        v-bind="{ ...forwarded, ...$attrs }"
        v-model="search"
        data-slot="command-stack-input"
        auto-focus
        :placeholder="placeholder"
        :class="
          cn(
            'placeholder:text-muted-foreground h-full w-full flex-1 bg-transparent px-2 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
            props.class,
          )
        "
      />
      <InputGroupAddon>
        <InputGroupButton
          v-if="isNested"
          size="icon-xs"
          aria-label="Back"
          data-slot="command-stack-back"
          @pointerdown="keepFocus"
          @click="popPage"
        >
          <ChevronLeft class="rtl:rotate-180" />
        </InputGroupButton>
        <Search v-else class="size-4 shrink-0 opacity-50" aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  </div>
</template>
