<script setup lang="ts">
import { useIsMac } from "@sulaf/registry/shared/hooks/use-is-mac/useIsMac";

const isMac = useIsMac();
</script>

<template>
  <p class="text-sm">
    Shortcut hint:
    <KbdGroup>
      <Kbd>
        {{ isMac ? "⌘K" : "Ctrl K" }}
      </Kbd>
    </KbdGroup>
  </p>
</template>
