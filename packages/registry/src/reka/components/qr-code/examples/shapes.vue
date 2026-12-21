<script setup lang="ts">
import type { QrCodeProps, QrCodeShape } from "@sulaf/registry/reka/components/qr-code";
import { Tabs, TabsList, TabsTrigger } from "@sulaf/ui/components/ui/tabs";
import { reactiveOmit } from "@vueuse/core";
import { ref, watch } from "vue";

const props = withDefaults(defineProps<QrCodeProps>(), {
  value: "https://sulaf-qzfg8h.cranl.net",
  shape: "dots",
  size: 220,
});
const shared = reactiveOmit(props, "shape");

const shapes: QrCodeShape[] = ["dots", "square", "rounded", "diamond"];
const shape = ref(props.shape);
watch(
  () => props.shape,
  (value) => (shape.value = value),
);
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <QrCode v-bind="shared" :shape="shape">
      <QrCodeSvg />
    </QrCode>
    <Tabs v-model="shape">
      <TabsList aria-label="Shape">
        <TabsTrigger v-for="item in shapes" :key="item" :value="item" class="capitalize">
          {{ item }}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  </div>
</template>
