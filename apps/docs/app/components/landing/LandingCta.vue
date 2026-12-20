<script setup lang="ts">
/** The call to action of the site layer in `design/DESIGN.md`: 42px, 14px radius. */
const props = withDefaults(
  defineProps<{
    to: string;
    variant?: "primary" | "secondary";
  }>(),
  { variant: "primary" },
);
</script>

<template>
  <NuxtLink
    :to="props.to"
    :class="
      props.variant === 'primary'
        ? 'bg-primary text-primary-foreground hover:bg-primary/85'
        : 'bg-muted/60 text-foreground hover:bg-muted'
    "
    class="inline-flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-[14px] px-[18px] text-sm font-medium whitespace-nowrap outline-none [transition:background-color_150ms,scale_120ms_ease-out] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97]"
  >
    <slot />
  </NuxtLink>
</template>
