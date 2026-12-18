<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();
</script>

<template>
  <!-- Hides the native stepper arrows. -->
  <Input
    type="number"
    inputmode="decimal"
    autocomplete="off"
    :class="
      cn(
        '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
        props.class,
      )
    "
  />
</template>
