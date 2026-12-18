<script setup lang="ts">
import type { PasswordInputProps } from "@sulaf/registry/reka/components/password-input";
import { useCloned } from "@vueuse/core";
import { computed, ref } from "vue";

const props = withDefaults(defineProps<PasswordInputProps>(), {
  defaultVisible: false,
  disabled: false,
  autocomplete: "new-password",
});

const password = ref("");
const confirmation = ref("");
const { cloned: visible } = useCloned(() => props.defaultVisible);

const mismatch = computed(() => confirmation.value !== "" && confirmation.value !== password.value);
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <PasswordInput
      v-bind="props"
      v-model="password"
      v-model:visible="visible"
      aria-label="New password"
      placeholder="New password"
    />
    <PasswordInput
      v-bind="props"
      v-model="confirmation"
      v-model:visible="visible"
      aria-label="Confirm password"
      placeholder="Confirm password"
      :aria-invalid="mismatch"
      aria-describedby="password-mismatch"
    />
    <p id="password-mismatch" aria-live="polite" class="text-xs text-destructive empty:sr-only">
      {{ mismatch ? "The passwords do not match" : "" }}
    </p>
  </div>
</template>
