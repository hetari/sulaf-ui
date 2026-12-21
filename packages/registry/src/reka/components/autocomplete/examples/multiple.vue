<script setup lang="ts">
import { SearchIcon, XIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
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
  /** Let the clear button also remove the selection. */
  resetModelValueOnClear?: boolean;
};

const props = withDefaults(defineProps<DemoProps>(), {
  placeholder: "Select frameworks...",
  ariaLabel: "Frameworks",
  groupLabel: "Frameworks",
  emptyText: "No framework found.",
  disabled: false,
  resetModelValueOnClear: false,
  disableAnimation: false,
});

const frameworks = ["Vue", "React", "Svelte", "Angular", "Solid", "Nuxt", "Next.js"];
const value = ref<string[]>(["Vue"]);

const remove = (framework: string) => {
  value.value = value.value.filter((item) => item !== framework);
};
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-3">
    <div v-if="value.length" class="flex flex-wrap gap-2">
      <span
        v-for="framework in value"
        :key="framework"
        class="flex items-center gap-1 rounded-full bg-muted/60 py-0.5 ps-3 pe-1 text-xs hover:bg-muted"
      >
        {{ framework }}
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          class="rounded-full text-muted-foreground"
          :aria-label="`Remove ${framework}`"
          :disabled="props.disabled"
          @click="remove(framework)"
        >
          <XIcon />
        </Button>
      </span>
    </div>

    <Autocomplete
      :disable-animation="props.disableAnimation"
      v-model="value"
      multiple
      :disabled="props.disabled"
      :reset-model-value-on-clear="props.resetModelValueOnClear"
    >
      <AutocompleteControl>
        <SearchIcon class="ms-2 size-4 shrink-0 text-muted-foreground" />
        <AutocompleteInput :placeholder="props.placeholder" :aria-label="props.ariaLabel" />
        <AutocompleteClear />
        <AutocompleteTrigger class="mx-2" />
      </AutocompleteControl>

      <AutocompleteContent>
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
  </div>
</template>
