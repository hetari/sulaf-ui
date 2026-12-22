<script setup lang="ts">
import type { CursorProps } from "@sulaf/registry/shared/components/cursor";
import { tryOnBeforeUnmount, useBroadcastChannel, useEventListener } from "@vueuse/core";
import { type Color, colorToString } from "reka-ui";
import { computed, ref, shallowRef, useTemplateRef, watch } from "vue";

/** What you set here shows on your pointer, in this window and in the others. */
type DemoProps = Omit<CursorProps, "x" | "y" | "color"> & { color?: string | Color };

/** A position in the box with the look of that pointer, or a goodbye. */
type Move = { id: string; x?: number; y?: number; name?: string; message?: string; color?: string };

const props = withDefaults(defineProps<DemoProps>(), { name: "", message: "" });
const color = computed(() =>
  typeof props.color === "object" ? colorToString(props.color) : props.color,
);

// Only shown after a message or a pointer move, so the server and the browser never disagree.
const id = Math.random().toString(36).slice(2, 5).toUpperCase();
const box = useTemplateRef("box");
const mine = shallowRef<{ x: number; y: number }>();
const others = ref<Record<string, Move & { x: number; y: number }>>({});

// Shares between tabs of one browser. For other people, send the same data through your server.
const { data, post } = useBroadcastChannel<Move, Move>({ name: "cursor" });

watch(data, ({ x, y, ...move }) => {
  if (x === undefined || y === undefined) delete others.value[move.id];
  else others.value[move.id] = { ...move, x, y };
});

useEventListener(box, ["pointerdown", "pointermove"], (event) => {
  const rect = box.value!.getBoundingClientRect();
  const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  // A finger has no cursor to replace, so only the others see it.
  if (event.pointerType !== "touch") mine.value = point;
  const { name, message } = props;
  post({ id, ...point, name, message, color: color.value });
});

const leave = () => post({ id });
useEventListener(box, "pointerleave", () => {
  mine.value = undefined;
  leave();
});
useEventListener("pagehide", leave);
tryOnBeforeUnmount(leave);
</script>

<template>
  <!-- The system pointer hides only once the drawn one is there to replace it. -->
  <div
    ref="box"
    class="relative flex h-64 w-full touch-pan-y items-center justify-center overflow-hidden rounded-xl bg-muted/50"
    :class="mine && 'cursor-none'"
  >
    <p class="px-6 text-center text-sm text-muted-foreground select-none">
      Move your pointer or finger here.
    </p>
    <!-- Your own pointer never glides, so it does not trail behind your hand. -->
    <Cursor
      v-if="mine"
      :x="mine.x"
      :y="mine.y"
      :name="props.name"
      :message="props.message"
      :color="color"
      disable-animation
    />
    <Cursor
      v-for="(point, from) in others"
      :key="from"
      :x="point.x"
      :y="point.y"
      :name="point.name || `Guest ${from}`"
      :message="point.message"
      :color="point.color ?? 'var(--chart-2)'"
      :disable-animation="props.disableAnimation"
    />
  </div>
</template>
