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
  if (context.paste(item.pair.value.id, text, "value")) event.preventDefault();
}

/** Enter on the last row adds a row. Otherwise it moves to the next key. */
function onEnter() {
  const next = item.index.value + 1;
  if (next < context.pairs.value.length) context.focus(next, "key");
  else context.add();
}
</script>

<template>
  <Input
    :model-value="item.pair.value.value"
    :disabled="context.disabled.value"
    :readonly="context.readonly.value"
    :aria-label="`Value ${item.index.value + 1}`"
    :aria-invalid="item.errors.value.value ? true : undefined"
    :aria-describedby="item.errors.value.value ? item.errorIds.value : undefined"
    data-slot="key-value-value-input"
    :class="cn('min-w-0 flex-1 basis-40', props.class)"
    @update:model-value="context.update(item.pair.value.id, { value: String($event) })"
    @blur="context.normalize(item.pair.value.id)"
    @paste="onPaste"
    @keydown.enter.prevent="onEnter"
  />
</template>
