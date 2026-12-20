<script setup lang="ts">
/** The one Angle Slider that the whole page takes apart. Every copy shares one value. */
const props = withDefaults(
  defineProps<{
    dir?: "ltr" | "rtl";
    /** A copy that only mirrors another one. It draws each change at once. */
    mirror?: boolean;
  }>(),
  { dir: "ltr", mirror: false },
);

const model = defineModel<number[]>({ required: true });
</script>

<template>
  <AngleSlider
    v-model="model"
    :dir="props.dir"
    :min="0"
    :max="360"
    :size="112"
    :thickness="18"
    :disable-animation="props.mirror"
  >
    <AngleSliderTrack>
      <AngleSliderRange />
    </AngleSliderTrack>
    <AngleSliderThumb class="size-7 border-2" aria-label="Angle" />
    <AngleSliderValue class="text-4xl tracking-[-0.03em] text-foreground" />
  </AngleSlider>
</template>
