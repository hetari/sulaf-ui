<script setup lang="ts">
import { isClient, reactiveOmit, tryOnScopeDispose } from "@vueuse/core";
import type { FunctionalComponent, Slot } from "vue";

import FloatingPanel from "./FloatingPanel.vue";
import FloatingPanelContent from "./FloatingPanelContent.vue";
import type { FloatingPanelPoint, FloatingPanelSize, FloatingPanelStage } from "./types";
import { outletCount, persistedPanels } from "./usePersistedFloatingPanel";
import type { PersistedFloatingPanel } from "./usePersistedFloatingPanel";

// The server renders no kept panel, so it must not count outlets.
if (isClient) {
  outletCount.value++;
  tryOnScopeDispose(() => {
    outletCount.value--;
    persistedPanels.forEach((panel) => panel.release());
  });
}

// One component type for all slots, so a new slot from a new page patches the panel content
// and keeps its state.
const Content: FunctionalComponent<{ render?: Slot }> = (props) => props.render?.();
Content.props = ["render"];

const rootProps = (panel: PersistedFloatingPanel) => reactiveOmit(panel.props, "persist");

function onUpdateOpen(panel: PersistedFloatingPanel, open: boolean) {
  panel.set("open", open);
  // Content that stays mounted has no close event to wait for.
  if (!open && panel.props.unmountOnHide === false) panel.release();
}

/** Runs after the close animation, when the content is gone. */
function onClosed(panel: PersistedFloatingPanel, event: Event) {
  const { trigger } = panel;
  if (!event.defaultPrevented && trigger?.isConnected && document.activeElement === document.body) {
    event.preventDefault();
    trigger.focus();
  }
  panel.release();
}
</script>

<template>
  <template v-for="[key, panel] in persistedPanels" :key="key">
    <FloatingPanel
      v-if="panel.content"
      v-bind="rootProps(panel)"
      :open="panel.state.open"
      :position="panel.state.position"
      :size="panel.state.size"
      :stage="panel.state.stage"
      @update:open="onUpdateOpen(panel, $event)"
      @update:position="panel.set('position', $event as FloatingPanelPoint)"
      @update:size="panel.set('size', $event as FloatingPanelSize)"
      @update:stage="panel.set('stage', $event as FloatingPanelStage)"
    >
      <FloatingPanelContent
        v-bind="panel.content.bindings"
        @close-auto-focus="onClosed(panel, $event)"
      >
        <Content :render="panel.content.slot" />
      </FloatingPanelContent>
    </FloatingPanel>
  </template>
</template>
