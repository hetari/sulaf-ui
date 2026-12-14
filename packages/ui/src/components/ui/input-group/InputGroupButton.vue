<script setup lang="ts">
import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

import type { InputGroupButtonVariants } from ".";
import { inputGroupButtonVariants } from ".";

interface InputGroupButtonProps {
  variant?: ButtonVariants["variant"];
  size?: InputGroupButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

const props = withDefaults(defineProps<InputGroupButtonProps>(), {
  size: "xs",
  variant: "ghost",
});
</script>

<template>
  <Button
    :data-size="props.size"
    :variant="props.variant"
    :class="cn(inputGroupButtonVariants({ size: props.size }), props.class)"
  >
    <slot />
  </Button>
</template>
