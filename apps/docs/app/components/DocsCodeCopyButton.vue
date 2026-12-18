<script setup lang="ts">
import { CheckIcon, CopyIcon } from "@lucide/vue";
import { Swap, SwapOff, SwapOn } from "@sulaf/registry/reka/components/swap";
import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import { Button } from "@sulaf/ui/components/ui/button";
import { useClipboard } from "@vueuse/core";

/** The code block copy button, with the icons swapped by the registry `swap` item. */
const props = withDefaults(
  defineProps<{
    value: string;
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  }>(),
  { variant: "ghost", size: "icon-xs" },
);

const { copy, copied } = useClipboard({ copiedDuring: 2000, legacy: true });
</script>

<template>
  <Swap :swapped="copied" animation="scale" as-child @click="copy(props.value)">
    <Button
      data-slot="code-block-copy-button"
      :data-copied="copied || undefined"
      :variant="variant"
      :size="size"
      :aria-label="copied ? 'Copied' : 'Copy'"
    >
      <SwapOn as="span"><CheckIcon /></SwapOn>
      <SwapOff as="span"><CopyIcon /></SwapOff>
    </Button>
  </Swap>
  <span aria-live="polite" class="sr-only">{{ copied ? "Copied" : "" }}</span>
</template>
