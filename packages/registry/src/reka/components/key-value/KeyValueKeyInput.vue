<script setup lang="ts">
import { Input } from "@sulaf/ui/components/ui/input";
import { cn } from "@sulaf/ui/lib/utils";

import { injectKeyValueContext, injectKeyValueItemContext } from "./context";
import type { KeyValueInputProps } from "./types";

// Other attributes, such as `placeholder` and `maxlength`, go to the `<input>`.
const props = defineProps<KeyValueInputProps>();

const context = injectKeyValueContext();
const item = injectKeyValueItemContext();

function onPaste(event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text") ?? "";
  if (context.paste(item.pair.value.id, text, "key")) event.preventDefault();
}

function onEnter() {
  context.focus(item.index.value, "value");
}
</script>

<template>
  <Input
    :model-value="item.pair.value.key"
    :disabled="context.disabled.value"
    :readonly="context.readonly.value"
    :aria-label="`Key ${item.index.value + 1}`"
    :aria-invalid="item.errors.value.key ? true : undefined"
    :aria-describedby="item.errors.value.key ? item.errorIds.key : undefined"
    data-slot="key-value-key-input"
    :class="cn('min-w-0 flex-1 basis-40', props.class)"
    @update:model-value="context.update(item.pair.value.id, { key: String($event) })"
    @blur="context.normalize(item.pair.value.id)"
    @paste="onPaste"
    @keydown.enter.prevent="onEnter"
  />
</template>
