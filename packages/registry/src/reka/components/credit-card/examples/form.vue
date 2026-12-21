<script setup lang="ts">
import {
  type CreditCardProps,
  cardNumberSchema,
} from "@sulaf/registry/reka/components/credit-card";
import { reactive, ref, useId } from "vue";

// The fields below give the card its details, so they are not props of this demo.
const props = withDefaults(
  defineProps<
    Omit<CreditCardProps, "number" | "name" | "expiry" | "cvc" | "flipped" | "defaultFlipped">
  >(),
  { variant: "brand", flippable: true },
);

const card = reactive({ number: "", name: "", expiry: "", cvc: "" });
const flipped = ref(false);
const id = useId();
const numberError = ref("");

// Runs on blur, so a number that is not complete yet is not called wrong.
function validateNumber() {
  const valid = !card.number || cardNumberSchema.safeParse(card.number).success;
  numberError.value = valid ? "" : "This card number is not valid. Check the digits.";
}
</script>

<template>
  <div class="flex w-full max-w-80 flex-col gap-4">
    <CreditCard v-bind="{ ...props, ...card }" v-model:flipped="flipped" />
    <div class="grid grid-cols-2 gap-3">
      <div class="col-span-2 flex flex-col gap-2">
        <Label :for="`${id}-number`">Card number</Label>
        <Input
          :id="`${id}-number`"
          v-model="card.number"
          inputmode="numeric"
          autocomplete="cc-number"
          maxlength="19"
          :aria-invalid="Boolean(numberError)"
          :aria-describedby="numberError ? `${id}-number-error` : undefined"
          @update:model-value="numberError = ''"
          @blur="validateNumber"
        />
        <p
          v-if="numberError"
          :id="`${id}-number-error`"
          role="alert"
          class="text-destructive text-xs"
        >
          {{ numberError }}
        </p>
      </div>
      <div class="col-span-2 flex flex-col gap-2">
        <Label :for="`${id}-name`">Name on card</Label>
        <Input :id="`${id}-name`" v-model="card.name" autocomplete="cc-name" />
      </div>
      <div class="flex flex-col gap-2">
        <Label :for="`${id}-expiry`">Expiry (MM/YY)</Label>
        <Input :id="`${id}-expiry`" v-model="card.expiry" autocomplete="cc-exp" maxlength="5" />
      </div>
      <div class="flex flex-col gap-2">
        <Label :for="`${id}-cvc`">CVC</Label>
        <Input
          :id="`${id}-cvc`"
          v-model="card.cvc"
          inputmode="numeric"
          autocomplete="cc-csc"
          maxlength="4"
          @focus="flipped = true"
          @blur="flipped = false"
        />
      </div>
    </div>
  </div>
</template>
