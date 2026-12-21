<script setup lang="ts">
import type { FloatingPanelProps } from "@sulaf/registry/reka/components/floating-panel";

const props = withDefaults(defineProps<FloatingPanelProps>(), {
  open: undefined,
  draggable: true,
  resizable: true,
  closeOnEscape: true,
  defaultSize: () => ({ width: 360, height: 260 }),
  minSize: () => ({ width: 240, height: 160 }),
  disableAnimation: true,
});
</script>

<template>
  <FloatingPanel v-bind="props" :key="props.persist">
    <FloatingPanelTrigger as-child>
      <Button variant="outline">Open panel</Button>
    </FloatingPanelTrigger>
    <FloatingPanelContent>
      <FloatingPanelHeader>
        <FloatingPanelTitle>Notes</FloatingPanelTitle>
        <FloatingPanelMinimize />
        <FloatingPanelMaximize />
        <FloatingPanelClose />
      </FloatingPanelHeader>
      <FloatingPanelBody>
        <p>Drag the header to move the panel. Drag a side or a corner to resize it.</p>
      </FloatingPanelBody>
    </FloatingPanelContent>
  </FloatingPanel>
</template>
