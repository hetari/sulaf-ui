<script setup lang="ts">
import type { DateFieldProps } from "@sulaf/registry/reka/components/date-field";
import { ref } from "vue";

const props = withDefaults(defineProps<DateFieldProps<false>>(), {
  modelValue: undefined,
  placeholder: undefined,
  isDateUnavailable: undefined,
  name: "arrival",
  required: true,
});

const error = ref("");
const submitted = ref("");

function onSubmit(event: Event) {
  // The field adds a hidden input with `name`, so a native form can read it.
  const data = new FormData(event.currentTarget as HTMLFormElement);
  submitted.value = String(data.get(props.name!) ?? "");
  error.value = submitted.value ? "" : "Enter your arrival date.";
}
</script>

<template>
  <form class="flex w-full max-w-xs flex-col gap-4" novalidate @submit.prevent="onSubmit">
    <div class="flex flex-col gap-2">
      <Label id="date-field-form">Arrival</Label>
      <DateField
        v-bind="props"
        :range="false"
        aria-labelledby="date-field-form"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error ? 'date-field-form-error' : undefined"
        @update:model-value="error = ''"
      />
      <p v-if="error" id="date-field-form-error" role="alert" class="text-xs text-destructive">
        {{ error }}
      </p>
    </div>
    <Button type="submit">Book stay</Button>
    <p v-if="submitted" class="text-xs text-muted-foreground">
      Sent <code>{{ props.name }}={{ submitted }}</code>
    </p>
  </form>
</template>
