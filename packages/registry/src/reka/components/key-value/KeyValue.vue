<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive, useForwardExpose } from "reka-ui";
import { computed } from "vue";

import { provideKeyValueContext } from "./context";
import type { KeyValuePair, KeyValueProps } from "./types";
import { useKeyValue } from "./useKeyValue";

const props = withDefaults(defineProps<KeyValueProps>(), {
  as: "div",
  trim: true,
  stripQuotes: true,
  minItems: 0,
  maxItems: undefined,
  name: undefined,
  form: undefined,
});

const model = defineModel<KeyValuePair[]>({ default: () => [] });

const { forwardRef, currentElement } = useForwardExpose();
const context = useKeyValue(props, model, currentElement);
provideKeyValueContext(context);

const json = computed(() =>
  JSON.stringify(
    context.pairs.value
      .map(({ key, value }) => ({ key: props.trim ? key.trim() : key, value }))
      .filter((pair) => pair.key),
  ),
);
</script>

<template>
  <Primitive
    :ref="forwardRef"
    :as="as"
    :as-child="asChild"
    data-slot="key-value"
    :data-disabled="disabled ? '' : undefined"
    :data-readonly="readonly ? '' : undefined"
    :data-invalid="context.errors.value.size ? '' : undefined"
    :class="cn('flex w-full flex-col gap-2', props.class)"
  >
    <slot
      :pairs="context.pairs.value"
      :can-add="context.canAdd.value"
      :add="context.add"
      :remove="context.remove"
    />
    <input v-if="name" type="hidden" :name="name" :form="form" :value="json" :disabled="disabled" />
  </Primitive>
</template>
