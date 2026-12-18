<script setup lang="ts">
import { CheckIcon, CopyIcon } from "@lucide/vue";
import { useClipboard } from "@vueuse/core";

const command = "npx shadcn-vue@latest add @sulaf/swap";
const { copy, copied } = useClipboard({ source: command, copiedDuring: 2000 });
</script>

<template>
  <div class="flex items-center gap-2 rounded-2xl bg-muted/40 py-1.5 ps-4 pe-1.5">
    <code class="text-sm">{{ command }}</code>
    <!-- `copied` goes back to false after two seconds, and the icon swaps back with it. -->
    <Swap
      :swapped="copied"
      as="button"
      type="button"
      animation="scale"
      aria-label="Copy command"
      class="size-8 rounded-xl hover:bg-muted"
      @update:swapped="(value: boolean) => value && copy()"
    >
      <SwapOn><CheckIcon class="size-4" /></SwapOn>
      <SwapOff><CopyIcon class="size-4" /></SwapOff>
    </Swap>
  </div>
</template>
