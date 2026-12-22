<script setup lang="ts">
import { ImageZoom } from "@sulaf/registry/reka/components/image-zoom";
import { Button } from "@sulaf/ui/components/ui/button";
import { ref } from "vue";

const open = ref(false);
</script>

<template>
  <div class="flex w-full max-w-md flex-col items-center gap-2">
    <ImageZoom v-model:open="open">
      <img
        src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=2000&q=80"
        alt="Mountain lake at sunset"
        class="w-full rounded-lg"
      />
    </ImageZoom>
    <Button variant="outline" @click="open = true">Enlarge the photo</Button>
  </div>
</template>
