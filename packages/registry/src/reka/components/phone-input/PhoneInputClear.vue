<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { InputGroupButton } from "@sulaf/ui/components/ui/input-group";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { usePhoneInputContext } from "./context";
import type { PhoneInputClearProps } from "./types";
import { phoneInputClearVariants } from "./variants";

const props = withDefaults(defineProps<PhoneInputClearProps>(), { size: "icon-sm" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { props: root, value, rootRef, onClear } = usePhoneInputContext();

function clear() {
  onClear();
  // The button goes away, so move focus back to the field.
  rootRef.value?.querySelector<HTMLElement>('[data-slot="phone-input-field"]')?.focus();
}
</script>

<template>
  <InputGroupButton
    v-if="value"
    v-bind="forwarded"
    type="button"
    :disabled="root.disabled"
    aria-label="Clear phone number"
    data-slot="phone-input-clear"
    :class="cn(phoneInputClearVariants({ variant: root.variant }), props.class)"
    @click="clear"
  >
    <slot>
      <XIcon class="size-4" />
    </slot>
  </InputGroupButton>
</template>
