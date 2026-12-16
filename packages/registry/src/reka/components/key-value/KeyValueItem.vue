<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps, useId } from "reka-ui";
import { computed } from "vue";

import { injectKeyValueContext, provideKeyValueItemContext } from "./context";
import type { KeyValueItemProps } from "./types";

const props = withDefaults(defineProps<KeyValueItemProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "pair"));

const { pairs, errors } = injectKeyValueContext();

const pair = computed(() => props.pair);
const index = computed(() => pairs.value.findIndex((p) => p.id === pair.value.id));
const itemErrors = computed(() => errors.value.get(pair.value.id) ?? {});

const id = useId(undefined, "sulaf-key-value");
const errorIds = { key: `${id}-key-error`, value: `${id}-value-error` };

provideKeyValueItemContext({ pair, index, errors: itemErrors, errorIds });
</script>

<template>
  <Primitive
    v-bind="forwarded"
    role="listitem"
    data-slot="key-value-item"
    :data-invalid="itemErrors.key || itemErrors.value ? '' : undefined"
    :class="cn('flex flex-wrap items-start gap-2', props.class)"
  >
    <slot :pair="pair" :index="index" :errors="itemErrors" />
  </Primitive>
</template>
