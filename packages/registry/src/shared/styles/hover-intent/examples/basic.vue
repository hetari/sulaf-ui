<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";

const props = withDefaults(
  defineProps<{
    /** The side of the menu the submenus open on. */
    side?: "start" | "end";
    /** Wait before a submenu opens, in milliseconds. @preview min=0 max=600 step=50 */
    openDelay?: number;
    /** Wait before it closes, in milliseconds. @preview min=0 max=1000 step=50 */
    closeDelay?: number;
    /** The safe triangle. Turn it off to feel the difference. */
    safe?: boolean;
    /** Starts the triangle at the pointer, with a few lines of JavaScript. */
    follow?: boolean;
    /** Colors the triangle. */
    debug?: boolean;
  }>(),
  { side: "end", openDelay: 100, closeDelay: 300, safe: true, follow: true, debug: false },
);

const items = [
  { label: "Open" },
  { label: "Move to", submenu: ["Drafts", "Archive", "Invoices", "Shared", "Trash"] },
  { label: "Share with", submenu: ["Team", "Guests", "Anyone"] },
  { label: "Duplicate" },
  { label: "Delete" },
];

// Whole class names, so Tailwind finds them in this file.
const sides = {
  start: "hover-intent-start inset-e-full me-1",
  end: "hover-intent-end inset-s-full ms-1",
};

function track({ currentTarget, target, clientX, clientY }: MouseEvent) {
  const submenu = (currentTarget as HTMLElement).querySelector("ul");
  // The triangle stays where the pointer left the trigger.
  if (!props.follow || !submenu || submenu.contains(target as Node)) return;
  const { left, right, top } = submenu.getBoundingClientRect();
  // 8px behind the pointer, so the pointer is inside the triangle.
  submenu.style.setProperty("--hi-x", `${Math.max(left - clientX, clientX - right) + 8}px`);
  submenu.style.setProperty("--hi-y", `${clientY - top}px`);
}

const row =
  "flex w-full items-center rounded-sm px-2 py-1.5 text-start outline-none hover:bg-accent focus-visible:bg-accent";
</script>

<template>
  <!-- The key removes the pointer position when `follow` changes. -->
  <ul
    :key="String(props.follow)"
    class="w-40 rounded-md border border-transparent bg-popover p-1 text-sm text-popover-foreground shadow-md ring-[0.5px] ring-foreground/10 [@media(max-resolution:1dppx)]:ring-1"
  >
    <li
      v-for="item in items"
      :key="item.label"
      class="relative [&:has(>ul:hover)>button]:bg-accent"
      @mousemove="track"
    >
      <!-- tabindex makes Safari on iOS focus the button on tap, which opens the submenu. -->
      <button type="button" tabindex="0" :class="row">
        {{ item.label }}
        <ChevronRight
          v-if="item.submenu"
          class="ms-auto size-4 text-muted-foreground"
          :class="props.side === 'end' ? 'rtl:rotate-180' : 'ltr:rotate-180'"
        />
      </button>
      <ul
        v-if="item.submenu"
        class="hover-intent absolute top-0 z-10 w-36 rounded-md border border-transparent bg-popover p-1 shadow-md ring-[0.5px] ring-foreground/10 [@media(max-resolution:1dppx)]:ring-1"
        :class="[
          sides[props.side],
          !props.safe && 'before:hidden',
          props.debug && 'before:bg-ring/25',
        ]"
        :style="{ '--hi-in': `${props.openDelay}ms`, '--hi-out': `${props.closeDelay}ms` }"
      >
        <li v-for="child in item.submenu" :key="child">
          <button type="button" :class="row">{{ child }}</button>
        </li>
      </ul>
    </li>
  </ul>
</template>
