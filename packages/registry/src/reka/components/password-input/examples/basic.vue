<script setup lang="ts">
import type { PasswordInputProps } from "@sulaf/registry/reka/components/password-input";

const props = withDefaults(defineProps<PasswordInputProps>(), {
  visible: undefined,
  defaultVisible: false,
  disabled: false,
  toggleLabel: "Show password",
  autocomplete: "current-password",
});
</script>

<template>
  <PasswordInput v-bind="props" aria-label="Password" placeholder="Password" class="max-w-xs" />
</template>
