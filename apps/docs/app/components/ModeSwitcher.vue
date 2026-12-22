<script setup lang="ts">
const colorMode = useColorMode();

function toggleTheme() {
  // `value` is the theme on screen. `preference` can be "system".
  const next = colorMode.value === "dark" ? "light" : "dark";

  // Elements with their own color transitions would trail behind the page.
  const style = document.createElement("style");
  style.textContent = "*, *::before, *::after { transition: none !important }";
  document.head.append(style);
  const restore = () => requestAnimationFrame(() => style.remove());

  async function apply() {
    colorMode.preference = next;
    await nextTick();
  }

  // Phone browsers with a collapsing toolbar draw the view transition snapshot at
  // the wrong height, so only devices with a mouse or trackpad cross-fade.
  const animate =
    "startViewTransition" in document &&
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (animate) void document.startViewTransition(apply).finished.finally(restore);
  else void apply().then(restore);
}
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    class="group/toggle extend-touch-target size-8 rounded-[14px]"
    title="Toggle theme"
    @click="toggleTheme"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="size-4.5"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <path d="M12 3l0 18" />
      <path d="M12 9l4.65 -4.65" />
      <path d="M12 14.3l7.37 -7.37" />
      <path d="M12 19.6l8.85 -8.85" />
    </svg>
    <span class="sr-only">Toggle theme</span>
  </Button>
</template>
