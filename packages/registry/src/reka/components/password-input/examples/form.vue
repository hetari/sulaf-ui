<script setup lang="ts">
import type { PasswordInputProps } from "@sulaf/registry/reka/components/password-input";
import { ref } from "vue";

const props = withDefaults(defineProps<PasswordInputProps>(), {
  visible: undefined,
  defaultVisible: false,
  disabled: false,
});

const sent = ref(false);
</script>

<template>
  <form class="flex w-full max-w-xs flex-col gap-3" @submit.prevent="sent = true">
    <div class="flex flex-col gap-2">
      <Label for="login-email">Email</Label>
      <Input id="login-email" type="email" name="email" autocomplete="username" required />
    </div>
    <div class="flex flex-col gap-2">
      <Label for="login-password">Password</Label>
      <PasswordInput v-bind="props" id="login-password" name="password" required />
    </div>
    <Button type="submit" size="sm">Sign in</Button>
    <p v-if="sent" role="status" class="text-xs text-muted-foreground">Form sent</p>
  </form>
</template>
