<script setup lang="ts">
import { LockKeyholeIcon } from "@lucide/vue";
import type { PasswordInputProps } from "@sulaf/registry/reka/components/password-input";

const props = withDefaults(defineProps<PasswordInputProps>(), {
  visible: undefined,
  defaultVisible: false,
  disabled: false,
});
</script>

<template>
  <PasswordInput v-bind="props" aria-label="Password" placeholder="Password" class="max-w-xs">
    <InputGroupAddon>
      <LockKeyholeIcon class="size-4" />
    </InputGroupAddon>
  </PasswordInput>
</template>
