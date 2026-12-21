<script setup lang="ts">
const props = defineProps<{ text: string }>();

const words = computed(() => props.text.split(" "));
</script>

<template>
  <h1
    class="max-w-[17ch] text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance"
  >
    <template v-for="(word, index) in words" :key="index">
      <!-- The mask of one word. Its padding keeps the descenders in view. -->
      <span
        class="-mx-[0.05em] -mb-[0.12em] inline-block overflow-clip px-[0.05em] pb-[0.12em] align-bottom"
        ><span class="word inline-block" :style="{ '--index': index }">{{ word }}</span></span
      >{{ " " }}
    </template>
  </h1>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .word {
    animation: rise 900ms var(--ease-settle) calc(var(--index) * 45ms) backwards;
  }
}

@keyframes rise {
  from {
    transform: translateY(115%);
  }
}
</style>
