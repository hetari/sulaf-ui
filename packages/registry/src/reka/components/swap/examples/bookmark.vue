<script setup lang="ts">
import { BookmarkIcon, CheckIcon } from "@lucide/vue";
</script>

<template>
  <Swap
    animation="fade"
    as="button"
    type="button"
    class="whitespace-nowrap rounded-full bg-muted/60 px-4 py-2 text-sm hover:bg-muted"
  >
    <SwapOn class="flex items-center gap-2 text-primary">
      <CheckIcon class="size-4" />
      Saved
    </SwapOn>
    <SwapOff class="flex items-center gap-2">
      <BookmarkIcon class="size-4" />
      Save for later
    </SwapOff>
  </Swap>
</template>
