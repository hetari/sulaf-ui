<script setup lang="ts">
import { useCloned } from "@vueuse/core";
import { ref } from "vue";

type DemoProps = {
  format?: "international" | "national" | "e164";
};

const props = withDefaults(defineProps<DemoProps>(), {
  format: "international",
});

const phone = ref("+1 415 555 2671");
const { cloned: format } = useCloned(() => props.format);
const formats = ["international", "national", "e164"] as const;
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <PhoneInput v-model="phone" default-country="US" :format="format">
      <PhoneInputCountrySelect />
      <PhoneInputField aria-label="Phone number" />
      <PhoneInputClear />
    </PhoneInput>
    <div class="flex gap-2">
      <Button
        v-for="option in formats"
        :key="option"
        size="sm"
        :variant="format === option ? 'default' : 'outline'"
        :aria-pressed="format === option"
        @click="format = option"
      >
        {{ option }}
      </Button>
    </div>
  </div>
</template>
