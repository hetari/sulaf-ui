<script setup lang="ts">
import { DownloadIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";

import { injectQrCodeContext } from "./context";
import type { QrCodeDownloadProps } from "./types";
import { downloadQrCode } from "./useQrCodeDownload";

const props = withDefaults(defineProps<QrCodeDownloadProps>(), {
  format: "png",
  filename: "qr-code",
  resolution: 1024,
  variant: "outline",
  size: "sm",
});
const delegated = reactiveOmit(props, "format", "filename", "resolution");

const { svg, count } = injectQrCodeContext();

function save() {
  if (svg.value) void downloadQrCode(svg.value, props);
}
</script>

<template>
  <Button
    v-bind="delegated"
    type="button"
    data-slot="qr-code-download"
    :disabled="!count"
    @click="save"
  >
    <slot>
      <DownloadIcon />
      Download {{ format.toUpperCase() }}
    </slot>
  </Button>
</template>
