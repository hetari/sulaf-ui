<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core";
import { DialogRoot, useForwardProps } from "reka-ui";
import { computed, toRef } from "vue";

import { provideFloatingPanel } from "./context";
import type { FloatingPanelEmits, FloatingPanelProps } from "./types";
import { useFloatingPanelWindow } from "./useFloatingPanelWindow";
import { usePersistedFloatingPanel } from "./usePersistedFloatingPanel";

const props = withDefaults(defineProps<FloatingPanelProps>(), {
  open: undefined,
  // Left to Reka. Without this, Vue turns an absent boolean into `false`.
  unmountOnHide: undefined,
  position: undefined,
  size: undefined,
  stage: undefined,
  defaultStage: "default",
  defaultSize: () => ({ width: 400, height: 300 }),
  minSize: () => ({ width: 240, height: 160 }),
  draggable: true,
  resizable: true,
  closeOnEscape: true,
});
const emit = defineEmits<FloatingPanelEmits>();

const persisted = usePersistedFloatingPanel(props, (name, value) =>
  // One call for all four events: TypeScript cannot match the name to its value.
  emit(`update:${name}` as "update:open", value as boolean),
);

const positionModel = defineModel<FloatingPanelProps["position"]>("position");
const sizeModel = defineModel<FloatingPanelProps["size"]>("size");
const stageModel = defineModel<FloatingPanelProps["stage"]>("stage");
// A kept panel stores its values outside this component.
const position = persisted?.model("position") ?? positionModel;
const size = persisted?.model("size") ?? sizeModel;
const storedStage = persisted?.model("stage") ?? stageModel;
const stage = computed(() => storedStage.value ?? props.defaultStage);

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "persist",
    "position",
    "defaultPosition",
    "size",
    "defaultSize",
    "stage",
    "defaultStage",
    "minSize",
    "maxSize",
    "draggable",
    "resizable",
    "allowOverflow",
    "closeOnEscape",
    "disableAnimation",
  ),
);

function setOpen(open: boolean) {
  if (persisted) persisted.panel.set("open", open);
  else emit("update:open", open);
}

provideFloatingPanel({
  ...useFloatingPanelWindow({ props, position, size, stage }),
  stage,
  setStage: (value) => (storedStage.value = value),
  draggable: toRef(() => props.draggable),
  resizable: toRef(() => props.resizable),
  closeOnEscape: toRef(() => props.closeOnEscape),
  disableAnimation: toRef(() => props.disableAnimation ?? false),
  persisted,
});
</script>

<template>
  <DialogRoot
    v-slot="slotProps"
    v-bind="persisted ? { ...forwarded, open: persisted.panel.state.open } : forwarded"
    :modal="false"
    @update:open="setOpen"
  >
    <slot v-bind="slotProps" />
  </DialogRoot>
</template>
