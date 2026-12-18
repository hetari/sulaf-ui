<script setup lang="ts">
import type { FloatingPanelProps } from "@sulaf/registry/reka/components/floating-panel";

const props = withDefaults(defineProps<FloatingPanelProps>(), {
  open: undefined,
  draggable: true,
  resizable: true,
  closeOnEscape: true,
  persist: "floating-panel-demo",
  defaultPosition: () => ({ x: 24, y: 96 }),
  defaultSize: () => ({ width: 320, height: 240 }),
  minSize: () => ({ width: 240, height: 160 }),
});
</script>

<template>
  <FloatingPanel v-bind="props" :key="props.persist">
    <FloatingPanelTrigger as-child>
      <Button variant="outline">Open persistent panel</Button>
    </FloatingPanelTrigger>
    <FloatingPanelContent>
      <FloatingPanelHeader>
        <FloatingPanelTitle>Scratchpad</FloatingPanelTitle>
        <FloatingPanelMinimize />
        <FloatingPanelMaximize />
        <FloatingPanelClose />
      </FloatingPanelHeader>
      <FloatingPanelBody class="flex flex-col gap-2">
        <p>Type something, then open another page. The panel stays until you close it.</p>
        <!-- The text lives in the textarea, not in the page, so it stays too. -->
        <Textarea aria-label="Notes" />
      </FloatingPanelBody>
    </FloatingPanelContent>
  </FloatingPanel>
</template>
