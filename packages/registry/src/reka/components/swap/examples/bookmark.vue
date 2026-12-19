<script setup lang="ts">
import { BookmarkIcon, CheckIcon } from "@lucide/vue";
</script>

<template>
  <!-- Both labels share one grid cell, so the button keeps the width of the longer one. -->
  <Swap
    animation="fade"
    as="button"
    type="button"
    class="inline-grid whitespace-nowrap rounded-full bg-muted/60 px-4 py-2 text-sm *:[grid-area:1/1] hover:bg-muted"
  >
    <SwapOn class="flex items-center justify-center gap-2 text-primary data-[state=off]:static">
      <CheckIcon class="size-4" />
      Saved
    </SwapOn>
    <SwapOff class="flex items-center justify-center gap-2 data-[state=on]:static">
      <BookmarkIcon class="size-4" />
      Save for later
    </SwapOff>
  </Swap>
</template>
