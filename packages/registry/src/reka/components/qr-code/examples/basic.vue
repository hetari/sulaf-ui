<script setup lang="ts">
import type { QrCodeProps } from "@sulaf/registry/reka/components/qr-code";

const props = withDefaults(defineProps<QrCodeProps>(), {
  value: "https://sulaf-qzfg8h.cranl.net",
  shape: "dots",
  size: 240,
  margin: 2,
  logoSize: 0.25,
});

/** An `<img>` logo goes in the downloaded file. An inline `<svg>` does not. */
const logo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96"><circle cx="12" cy="12" r="11" fill="#52525b"/><path d="M8 15c2 2 8 1 7-2s-7-1-6-4 5-2 6-1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
)}`;
</script>

<template>
  <QrCode v-bind="props">
    <QrCodeSvg>
      <QrCodeOverlay v-if="props.logoSize">
        <img :src="logo" alt="" />
      </QrCodeOverlay>
    </QrCodeSvg>
  </QrCode>
</template>
