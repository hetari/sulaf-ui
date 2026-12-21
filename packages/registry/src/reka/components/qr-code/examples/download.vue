<script setup lang="ts">
import type { QrCodeProps } from "@sulaf/registry/reka/components/qr-code";
import { Input } from "@sulaf/ui/components/ui/input";
import { reactiveOmit } from "@vueuse/core";
import { ref, watch } from "vue";

type Props = QrCodeProps & {
  /** File name without the extension. */
  filename?: string;
  /**
   * Width and height of the file in pixels.
   * @preview min=256 max=2048 step=128
   */
  resolution?: number;
  /** Style of the download buttons. */
  variant?: "default" | "outline" | "secondary" | "ghost";
  /** Size of the download buttons. */
  buttonSize?: "default" | "sm" | "lg";
};

const props = withDefaults(defineProps<Props>(), {
  value: "https://sulaf-qzfg8h.cranl.net",
  size: 220,
  logoSize: 0.25,
  filename: "qr-code",
  resolution: 1024,
  variant: "outline",
  buttonSize: "sm",
});
const shared = reactiveOmit(props, "value", "filename", "resolution", "variant", "buttonSize");

const text = ref(props.value);
watch(
  () => props.value,
  (value) => (text.value = value),
);

/** An `<img>` logo goes in the downloaded file. An inline `<svg>` does not. */
const logo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96"><circle cx="12" cy="12" r="11" fill="#52525b"/><path d="M8 15c2 2 8 1 7-2s-7-1-6-4 5-2 6-1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
)}`;
</script>

<template>
  <div class="flex w-full max-w-xs flex-col items-center gap-3">
    <Input v-model="text" aria-label="Text to encode" />
    <QrCode v-bind="shared" :value="text">
      <QrCodeSvg>
        <QrCodeOverlay v-if="props.logoSize">
          <img :src="logo" alt="" />
        </QrCodeOverlay>
      </QrCodeSvg>
      <div class="flex gap-2">
        <QrCodeDownload
          v-for="format in ['png', 'svg'] as const"
          :key="format"
          :format="format"
          :filename="props.filename"
          :resolution="props.resolution"
          :variant="props.variant"
          :size="props.buttonSize"
        />
      </div>
    </QrCode>
  </div>
</template>
