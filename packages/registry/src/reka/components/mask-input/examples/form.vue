<script setup lang="ts">
import type { MaskInputProps } from "@sulaf/registry/reka/components/mask-input";
import { ref } from "vue";

const props = withDefaults(defineProps<MaskInputProps>(), { mask: "creditCard" });

const sent = ref("");

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement);
  sent.value = [...data].map(([key, value]) => `${key}=${value}`).join(", ");
}
</script>

<template>
  <form class="flex w-full max-w-sm flex-col gap-3" @submit.prevent="onSubmit">
    <div class="flex flex-col gap-1.5">
      <label for="card-number" class="text-sm font-medium">Card number</label>
      <MaskInput
        v-bind="props"
        id="card-number"
        mask="creditCard"
        name="card"
        autocomplete="cc-number"
        required
        placeholder="1234 5678 9012 3456"
      />
    </div>
    <div class="grid grid-cols-2 gap-3">
      <div class="flex flex-col gap-1.5">
        <label for="card-expiry" class="text-sm font-medium">Expiry</label>
        <MaskInput
          v-bind="props"
          id="card-expiry"
          mask="creditCardExpiry"
          name="expiry"
          autocomplete="cc-exp"
          required
          placeholder="MM/YY"
        />
      </div>
      <div class="flex flex-col gap-1.5">
        <label for="card-cvc" class="text-sm font-medium">CVC</label>
        <MaskInput
          v-bind="props"
          id="card-cvc"
          mask="creditCardCvc"
          name="cvc"
          autocomplete="cc-csc"
          required
          placeholder="123"
        />
      </div>
    </div>
    <Button type="submit" size="sm" class="self-start">Pay</Button>
    <p v-if="sent" class="text-xs text-muted-foreground">Sent: {{ sent }}</p>
  </form>
</template>
