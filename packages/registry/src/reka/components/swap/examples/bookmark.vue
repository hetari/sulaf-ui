<script setup lang="ts">
import { BookmarkIcon, CheckIcon } from "@lucide/vue";
</script>

<template>
  <Swap
    animation="fade"
    as="button"
    type="button"
    class="whitespace-nowrap rounded-md border px-3 py-2 text-sm"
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
