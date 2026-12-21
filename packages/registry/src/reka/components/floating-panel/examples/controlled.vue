<script setup lang="ts">
import type {
  FloatingPanelPoint,
  FloatingPanelProps,
  FloatingPanelSize,
} from "@sulaf/registry/reka/components/floating-panel";
import { useStorage } from "@vueuse/core";
import { ref } from "vue";

const props = withDefaults(defineProps<FloatingPanelProps>(), {
  open: undefined,
  draggable: true,
  resizable: true,
  closeOnEscape: true,
  minSize: () => ({ width: 240, height: 160 }),
});

const open = ref(false);
// Kept in `localStorage`, so the panel comes back where the user left it.
const position = useStorage<FloatingPanelPoint>("floating-panel-position", { x: 24, y: 96 });
const size = useStorage<FloatingPanelSize>("floating-panel-size", { width: 320, height: 220 });
</script>

<template>
  <Button variant="outline" :aria-pressed="open" @click="open = !open">Toggle inspector</Button>
  <FloatingPanel
    v-bind="props"
    :key="props.persist"
    v-model:open="open"
    v-model:position="position"
    v-model:size="size"
  >
    <FloatingPanelContent>
      <FloatingPanelHeader>
        <FloatingPanelTitle>Inspector</FloatingPanelTitle>
        <FloatingPanelClose />
      </FloatingPanelHeader>
      <FloatingPanelBody class="tabular-nums">
        <p>x {{ Math.round(position.x) }}, y {{ Math.round(position.y) }}</p>
        <p>{{ Math.round(size.width) }} × {{ Math.round(size.height) }}</p>
      </FloatingPanelBody>
    </FloatingPanelContent>
  </FloatingPanel>
</template>
