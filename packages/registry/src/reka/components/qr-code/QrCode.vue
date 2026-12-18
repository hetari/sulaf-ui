<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { watchImmediate } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { shallowRef } from "vue";

import { provideQrCodeContext } from "./context";
import type { QrCodeEmits, QrCodeProps } from "./types";
import { useQrCode } from "./useQrCode";

const props = withDefaults(defineProps<QrCodeProps>(), {
  shape: "dots",
  size: 200,
  margin: 2,
  logoSize: 0,
});
const emits = defineEmits<QrCodeEmits>();

const code = useQrCode(props);
watchImmediate(code.error, (error) => error && emits("error", error));

provideQrCodeContext({ ...code, root: props, svg: shallowRef(null) });
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="qr-code"
    :data-shape="props.shape"
    :class="cn('inline-flex flex-col items-center gap-3', props.class)"
  >
    <slot :error="code.error.value" />
  </Primitive>
</template>
