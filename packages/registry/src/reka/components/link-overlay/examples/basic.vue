<script setup lang="ts">
import { BookmarkIcon } from "@lucide/vue";
import { ref } from "vue";

const saved = ref(false);
</script>

<template>
  <LinkBox
    as="article"
    class="flex w-full max-w-xs flex-col gap-2 rounded-xl bg-muted/60 p-2 transition-colors hover:bg-muted"
  >
    <img
      src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=640&q=80"
      alt=""
      class="aspect-video w-full rounded-lg bg-muted object-cover"
    />

    <div class="flex flex-col gap-1 px-1">
      <h2 class="text-sm font-medium">
        <LinkOverlay
          href="https://unsplash.com/s/photos/mountain-lake"
          target="_blank"
          rel="noreferrer"
        >
          Mountain lakes
        </LinkOverlay>
      </h2>
      <p class="text-sm text-pretty text-muted-foreground">
        Still water, sharp peaks and early light.
      </p>
    </div>

    <div class="flex items-center justify-between gap-2 ps-1">
      <Button as-child variant="link" size="xs" class="px-0 text-muted-foreground underline">
        <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Save"
        :aria-pressed="saved"
        @click="saved = !saved"
      >
        <BookmarkIcon :class="saved && 'fill-current'" />
      </Button>
    </div>
  </LinkBox>
</template>
