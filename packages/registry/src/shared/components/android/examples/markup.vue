<script setup lang="ts">
import { BellIcon, CameraIcon, ImageIcon } from "@lucide/vue";
</script>

<template>
  <Android class="max-w-72">
    <div class="flex h-full flex-col gap-3 px-3 pt-[14cqw] pb-4">
      <h3 class="px-2 text-xl font-medium">Inbox</h3>

      <div class="flex flex-col gap-1 rounded-xl bg-muted/40 p-1">
        <div class="flex items-center gap-3 rounded-xl p-2">
          <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
            <BellIcon class="size-5" />
          </div>
          <div class="min-w-0">
            <p class="truncate text-sm font-medium">Delivery update</p>
            <p class="truncate text-xs text-muted-foreground">Your order arrives today</p>
          </div>
        </div>
        <div class="flex items-center gap-3 rounded-xl p-2">
          <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
            <ImageIcon class="size-5" />
          </div>
          <div class="min-w-0">
            <p class="truncate text-sm font-medium">Omar shared an album</p>
            <p class="truncate text-xs text-muted-foreground">Weekend in the hills</p>
          </div>
        </div>
        <div class="flex items-center gap-3 rounded-xl p-2">
          <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
            <CameraIcon class="size-5" />
          </div>
          <div class="min-w-0">
            <p class="truncate text-sm font-medium">Scan saved</p>
            <p class="truncate text-xs text-muted-foreground">Receipt added to March</p>
          </div>
        </div>
      </div>

      <Button class="mt-auto">New message</Button>
    </div>
  </Android>
</template>
