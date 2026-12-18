<script setup lang="ts">
import { ChevronLeft, Search } from "@lucide/vue";
import { InputGroup, InputGroupAddon, InputGroupButton } from "@sulaf/ui/components/ui/input-group";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ListboxFilter, useForwardProps } from "reka-ui";
import { computed, useTemplateRef, watch } from "vue";

import { injectCommandStackContext } from "./context";
import type { CommandStackInputProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<CommandStackInputProps>(), { variant: "default" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "placeholder"));

const { search, isNested, activePage, pageData, popPage, enter } = injectCommandStackContext();

const placeholder = computed(
  () => pageData.get(activePage.value)?.placeholder ?? props.placeholder,
);

const wrapper = useTemplateRef("wrapper");

// The back button and the search icon swap in the same direction as the pages.
watch(
  isNested,
  (nested) => {
    const icon = wrapper.value?.querySelector("[data-slot=command-stack-back], svg");
    enter(icon, { x: nested ? 4 : -4, scale: 0.9 });
  },
  { flush: "post" },
);
</script>

<template>
  <div
    v-if="variant === 'line'"
    ref="wrapper"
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
      @pointerdown.prevent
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

  <div
    v-else
    ref="wrapper"
    data-slot="command-stack-input-wrapper"
    data-variant="default"
    class="p-1 pb-0"
  >
    <InputGroup
      class="bg-input/30 border-input/30 has-[[data-slot=command-stack-input]:focus-visible]:border-ring has-[[data-slot=command-stack-input]:focus-visible]:ring-ring/50 h-8 rounded-lg shadow-none has-[[data-slot=command-stack-input]:focus-visible]:ring-3 *:data-[slot=input-group-addon]:ps-2"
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
          class="-me-1"
          @pointerdown.prevent
          @click="popPage"
        >
          <ChevronLeft class="rtl:rotate-180" />
        </InputGroupButton>
        <Search v-else class="size-4 shrink-0 opacity-50" aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  </div>
</template>
