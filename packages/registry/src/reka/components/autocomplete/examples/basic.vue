<script setup lang="ts">
import { SearchIcon } from "@lucide/vue";
import { ref } from "vue";

type DemoProps = {
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  placeholder?: string;
  /** Accessible name of the input. */
  ariaLabel?: string;
  groupLabel?: string;
  emptyText?: string;
  disabled?: boolean;
  /** Open the list when the input gets focus. */
  openOnFocus?: boolean;
  /** Open the list when you click the input. */
  openOnClick?: boolean;
  highlightOnHover?: boolean;
  /** Go from the last item to the first with the arrow keys. */
  loop?: boolean;
  /** Reset the input text when the list closes. */
  resetSearchTermOnBlur?: boolean;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  /** @preview min=0 max=32 step=1 */
  sideOffset?: number;
};

const props = withDefaults(defineProps<DemoProps>(), {
  placeholder: "Search...",
  ariaLabel: "Framework",
  groupLabel: "Frameworks",
  emptyText: "No framework found.",
  disabled: false,
  openOnFocus: false,
  openOnClick: false,
  highlightOnHover: true,
  loop: false,
  resetSearchTermOnBlur: true,
  side: "bottom",
  align: "start",
  sideOffset: 8,
  disableAnimation: false,
});

const frameworks = ["Vue", "React", "Svelte", "Angular", "Solid", "Nuxt", "Next.js"];
const value = ref<string>();
</script>

<template>
  <Autocomplete
    :disable-animation="props.disableAnimation"
    v-model="value"
    :disabled="props.disabled"
    :open-on-focus="props.openOnFocus"
    :open-on-click="props.openOnClick"
    :highlight-on-hover="props.highlightOnHover"
    :loop="props.loop"
    :reset-search-term-on-blur="props.resetSearchTermOnBlur"
    class="w-full max-w-xs"
  >
    <AutocompleteControl>
      <SearchIcon class="ms-2 size-4 shrink-0 text-muted-foreground" />
      <AutocompleteInput :placeholder="props.placeholder" :aria-label="props.ariaLabel" />
      <AutocompleteClear />
      <AutocompleteTrigger class="mx-2" />
    </AutocompleteControl>

    <AutocompleteContent :side="props.side" :align="props.align" :side-offset="props.sideOffset">
      <AutocompleteEmpty>{{ props.emptyText }}</AutocompleteEmpty>
      <AutocompleteList>
        <AutocompleteGroup>
          <AutocompleteLabel>{{ props.groupLabel }}</AutocompleteLabel>
          <AutocompleteItem v-for="framework in frameworks" :key="framework" :value="framework">
            {{ framework }}
          </AutocompleteItem>
        </AutocompleteGroup>
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
</template>
