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
        :class="
          cn(
            'group/country-select',
            phoneInputCountrySelectVariants({ variant: root.variant }),
            props.class,
          )
        "
      >
        <span class="flex min-w-0 flex-1 items-center gap-2">
          <!-- The new flag rises as the old one leaves at the top. Both share one grid cell. -->
          <span v-if="props.showFlag" class="inline-grid shrink-0 *:[grid-area:1/1]">
            <Transition
              :css="!root.disableAnimation"
              enter-active-class="transition-[opacity,translate,filter] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              enter-from-class="opacity-0 motion-safe:translate-y-1/2 motion-safe:blur-[3px]"
              leave-active-class="transition-[opacity,translate,filter] duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]"
              leave-to-class="opacity-0 motion-safe:-translate-y-1/2 motion-safe:blur-[3px]"
            >
              <PhoneFieldCountryFlag :key="selected.code" :country-code="selected.code" />
            </Transition>
          </span>
          <span v-if="props.showCountryName" class="truncate text-sm font-medium">
            {{ selected.label }}
          </span>
          <span dir="ltr" class="text-xs text-muted-foreground">+{{ selected.callingCode }}</span>
        </span>
        <ChevronDownIcon
          :class="
            cn(
              'size-4 shrink-0 text-muted-foreground group-data-[state=open]/country-select:rotate-180',
              !root.disableAnimation &&
                'motion-safe:transition-transform motion-safe:duration-130 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-data-[state=open]/country-select:duration-180',
            )
          "
        />
      </Button>
    </PopoverTrigger>
    <PopoverContent
      v-bind="contentProps"
      data-slot="phone-input-country-content"
      :class="
        cn(
          'w-(--reka-popover-trigger-width) p-0 data-[state=closed]:pointer-events-none',
          root.disableAnimation
            ? 'animate-none! **:animate-none'
            : [
                'animation-duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animation-duration-130',
                // The list goes back toward the field, the way it came.
                'data-[side=bottom]:slide-out-to-top-2 data-[side=left]:slide-out-to-right-2 data-[side=right]:slide-out-to-left-2 data-[side=top]:slide-out-to-bottom-2' /* rtl-ok: follows the physical side */,
                // Reduced motion keeps the fade only.
                'motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]!',
                'motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-exit-translate-x:0]! motion-reduce:[--tw-exit-translate-y:0]!',
              ],
        )
      "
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
