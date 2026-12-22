<script setup lang="ts">
import { RotateCwIcon, Trash2Icon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { useEventListener, useMounted } from "@vueuse/core";
import { computed, ref, useTemplateRef, watch } from "vue";

import { buildSandboxDocument } from "./buildSandboxDocument";
import type { SandboxLog, SandboxPreviewProps } from "./types";

const props = defineProps<SandboxPreviewProps>();

const frame = useTemplateRef<HTMLIFrameElement>("frame");
const mounted = useMounted();
// `DOMParser` only exists in the browser.
const page = computed(() => (mounted.value ? buildSandboxDocument(props.files) : undefined));

// The id keeps a line's element when old lines drop, so only new lines are announced.
const logs = ref<(SandboxLog & { id: number })[]>([]);
let lines = 0;
const run = ref(0);
watch([page, run], () => (logs.value = []));

useEventListener("message", (event: MessageEvent) => {
  // Only this frame: the page may have other frames and other senders.
  if (!frame.value || event.source !== frame.value.contentWindow) return;
  // The page can post anything, so check the shape.
  const log = event.data?.sandboxLog as SandboxLog | undefined;
  if (typeof log?.text !== "string") return;
  // A loop that logs must not fill the memory.
  logs.value = [...logs.value.slice(-199), { level: log.level, text: log.text, id: lines++ }];
});
</script>

<template>
  <div data-slot="sandbox-preview" class="flex h-full min-h-0 flex-col">
    <!-- No `allow-same-origin`: the code must not reach the app around it. -->
    <!-- The browser's own white page, or dark text would sit on a dark app. -->
    <iframe
      :key="run"
      ref="frame"
      title="Preview"
      sandbox="allow-scripts allow-forms allow-modals"
      :srcdoc="page"
      class="min-h-0 w-full flex-1 border-0 bg-[Canvas] scheme-light"
    />
    <div data-slot="sandbox-console" class="shrink-0 border-t">
      <div class="flex items-center gap-1 px-3 py-1">
        <span class="me-auto text-xs text-muted-foreground">Console</span>
        <Button
          variant="ghost"
          size="icon-sm"
          class="pointer-coarse:size-11"
          aria-label="Run again"
          @click="run++"
        >
          <RotateCwIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          class="pointer-coarse:size-11"
          aria-label="Clear console"
          @click="logs = []"
        >
          <Trash2Icon />
        </Button>
      </div>
      <ScrollArea class="h-28">
        <!-- Focusable while it has lines, so that the keyboard can scroll them. -->
        <div
          role="log"
          aria-label="Console"
          :tabindex="logs.length ? 0 : undefined"
          dir="ltr"
          class="px-3 pb-2 font-mono text-xs focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
        >
          <ul>
            <li
              v-for="log in logs"
              :key="log.id"
              :data-level="log.level"
              class="py-0.5 wrap-anywhere whitespace-pre-wrap data-[level=error]:text-destructive"
            >
              <span v-if="log.level === 'error'" class="font-semibold">Error: </span>
              <span v-else-if="log.level === 'warn'" class="font-semibold">Warning: </span>
              {{ log.text }}
            </li>
          </ul>
        </div>
        <p v-if="!logs.length" class="px-3 pb-2 text-xs text-muted-foreground">
          Nothing logged yet
        </p>
      </ScrollArea>
    </div>
  </div>
</template>
