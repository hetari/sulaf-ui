<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@sulaf/ui/components/ui/command";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "@sulaf/ui/components/ui/popover";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, reactivePick } from "@vueuse/core";
import { type CountryCode, getCountryCallingCode } from "libphonenumber-js";
import {
  type PopoverContentEmits,
  type PopoverRootEmits,
  useForwardProps,
  useForwardPropsEmits,
} from "reka-ui";
import { computed } from "vue";

import { usePhoneInputContext } from "./context";
import PhoneFieldCountryFlag from "./PhoneFieldCountryFlag.vue";
import type { PhoneInputCountrySelectProps } from "./types";
import { phoneInputCountrySelectVariants } from "./variants";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<PhoneInputCountrySelectProps>(), {
  align: "start",
  showFlag: true,
});
const emits = defineEmits<PopoverRootEmits & PopoverContentEmits>();

const rootProps = useForwardProps(reactivePick(props, "open", "defaultOpen", "modal"));
const contentProps = useForwardPropsEmits(
  reactiveOmit(props, "open", "defaultOpen", "modal", "class", "showCountryName", "showFlag"),
  emits,
);

const { props: root, rootRef, country, countries, onCountryChange } = usePhoneInputContext();

// A custom `countries` list can leave out the current country. Still show the right one.
const selected = computed(
  () =>
    countries.value.find((option) => option.code === country.value) ?? {
      code: country.value,
      label: country.value,
      callingCode: getCountryCallingCode(country.value),
    },
);

function selectCountry(code: CountryCode, close: () => void) {
  onCountryChange(code);
  close();
}
</script>

<template>
  <Popover v-slot="{ close }" v-bind="rootProps" @update:open="emits('update:open', $event)">
    <PopoverAnchor v-if="rootRef" :reference="rootRef" />
    <PopoverTrigger as-child>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        :aria-label="`Select country ${selected.label} +${selected.callingCode}`"
        :disabled="root.disabled"
        v-bind="$attrs"
        data-slot="phone-input-country-select"
        :class="cn(phoneInputCountrySelectVariants({ variant: root.variant }), props.class)"
      >
        <span class="flex min-w-0 flex-1 items-center gap-2">
          <PhoneFieldCountryFlag v-if="props.showFlag" :country-code="selected.code" />
          <span v-if="props.showCountryName" class="truncate text-sm font-medium">
            {{ selected.label }}
          </span>
          <span dir="ltr" class="text-xs text-muted-foreground">+{{ selected.callingCode }}</span>
        </span>
        <ChevronDownIcon class="size-4 shrink-0 text-muted-foreground" />
      </Button>
    </PopoverTrigger>
    <PopoverContent
      v-bind="contentProps"
      data-slot="phone-input-country-content"
      class="w-(--reka-popover-trigger-width) p-0"
    >
      <Command :model-value="country">
        <CommandInput aria-label="Search countries" placeholder="Search countries" />
        <ScrollArea
          class="flex max-h-[300px] flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1 *:data-[slot=scroll-area-viewport]:scroll-py-1"
        >
          <CommandList class="max-h-none overflow-visible">
            <CommandEmpty>No countries found.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                v-for="option in countries"
                :key="option.code"
                :value="option.code"
                data-slot="phone-input-country-item"
                class="gap-3 data-[state=checked]:bg-accent"
                @select="selectCountry(option.code, close)"
              >
                <PhoneFieldCountryFlag
                  v-if="props.showFlag"
                  :country-code="option.code"
                  class="shrink-0"
                />
                <!-- The search reads the item's text, so hidden text is searchable too. -->
                <span :class="props.showCountryName ? 'min-w-0 flex-1 truncate' : 'sr-only'">
                  {{ option.label }}
                </span>
                <span dir="ltr" class="text-xs text-muted-foreground"
                  >+{{ option.callingCode }}</span
                >
                <span class="hidden">{{ option.code }}</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </ScrollArea>
      </Command>
    </PopoverContent>
  </Popover>
</template>
