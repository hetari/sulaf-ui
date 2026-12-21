<script setup lang="ts">
import type { QrCodeProps } from "@sulaf/registry/reka/components/qr-code";

const props = withDefaults(defineProps<QrCodeProps>(), {
  value: "https://sulaf-qzfg8h.cranl.net",
  size: 220,
  color: "#1e1b4b",
  eyeColor: "#4f46e5",
  backgroundColor: "#ffffff",
});
</script>

<template>
  <QrCode v-bind="props">
    <QrCodeSvg />
  </QrCode>
</template>
