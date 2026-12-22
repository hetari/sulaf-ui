<script setup lang="ts">
import { Loader2, PaperclipIcon, UploadIcon, X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { useDropZone, useFileDialog } from "@vueuse/core";
import { computed, ref, shallowReactive, useTemplateRef } from "vue";

import { useDataGridContext } from "./context";
import DataGridPopoverEditor from "./DataGridPopoverEditor.vue";
import type { DataGridEditorEmits, DataGridEditorProps, DataGridFile } from "./types";
import { getFiles, getLabel, getMeta, getPosition } from "./values";

const props = defineProps<DataGridEditorProps>();
const emit = defineEmits<DataGridEditorEmits>();

const { grid, disableAnimation } = useDataGridContext();

// The row can be gone by the time an upload ends, so keep where the cell was.
const position = getPosition(props.cell);
const meta = computed(() => getMeta(props.cell.column));
const limits = computed(() => (meta.value.variant === "file" ? meta.value : undefined));
const multiple = computed(() => limits.value?.multiple ?? true);
const files = computed(() => getFiles(props.value));

const busy = ref(false);
const error = ref("");
const dropArea = useTemplateRef("dropArea");

const { isOverDropZone } = useDropZone(dropArea, (dropped) => void add(dropped ?? []));
const { open, onChange } = useFileDialog({ reset: true });
onChange((list) => void add(Array.from(list ?? [])));

/** Checks a file against `accept`. A dropped file skips the check of the browser. */
function isAccepted(file: File) {
  const accept = limits.value?.accept;
  if (!accept) return true;
  return accept.split(",").some((entry) => {
    const type = entry.trim().toLowerCase();
    if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
    return type.endsWith("/*") ? file.type.startsWith(type.slice(0, -1)) : file.type === type;
  });
}

const toLocalFile = (file: File, index: number): DataGridFile => ({
  id: `${Date.now()}-${index}`,
  name: file.name,
  size: file.size,
  type: file.type,
  url: URL.createObjectURL(file),
});

async function add(added: File[]) {
  if (!added.length || busy.value) return;
  error.value = "";
  const maxSize = limits.value?.maxFileSize ?? Infinity;
  const room = multiple.value ? (limits.value?.maxFiles ?? Infinity) - files.value.length : 1;
  const accepted = added
    .filter((file) => file.size <= maxSize && isAccepted(file))
    .slice(0, Math.max(0, room));
  const refused = added.length - accepted.length;
  if (refused)
    error.value = `${refused} ${refused === 1 ? "file wasn’t" : "files weren’t"} added. Check the size, type and file limit.`;
  if (!accepted.length) return;

  busy.value = true;
  try {
    const uploaded = grid.uploadFiles
      ? await grid.uploadFiles({ ...position, files: accepted })
      : accepted.map(toLocalFile);
    const value = multiple.value ? [...files.value, ...uploaded] : uploaded;
    grid.editCell({ ...position, value });
  } catch {
    error.value = "Couldn’t upload. Check your connection and try again.";
  } finally {
    busy.value = false;
  }
}

/** Files whose delete has not finished. */
const removing = shallowReactive(new Set<string>());

async function remove(file: DataGridFile) {
  if (removing.has(file.id)) return;
  removing.add(file.id);
  error.value = "";
  try {
    await grid.deleteFiles?.({ ...position, fileIds: [file.id] });
    grid.editCell({ ...position, value: files.value.filter(({ id }) => id !== file.id) });
  } catch {
    error.value = "Couldn’t delete the file. Try again.";
  } finally {
    removing.delete(file.id);
  }
}
</script>

<template>
  <DataGridPopoverEditor
    :label="getLabel(cell.column)"
    class="flex w-72 flex-col gap-2 p-2"
    @close="emit('cancel')"
    @cancel="emit('cancel')"
  >
    <div
      ref="dropArea"
      :data-over="isOverDropZone ? '' : undefined"
      :data-invalid="error ? '' : undefined"
      :class="
        cn(
          'bg-muted/60 hover:bg-muted data-over:border-ring data-over:bg-muted data-invalid:border-destructive rounded-xl border border-transparent data-over:shadow-lg',
          !disableAnimation &&
            'motion-safe:transition-[background-color,border-color,box-shadow,scale] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:data-over:scale-[1.02]',
        )
      "
    >
      <Button
        variant="ghost"
        class="text-muted-foreground h-auto w-full flex-col rounded-[inherit] py-4 hover:bg-transparent dark:hover:bg-transparent"
        :aria-disabled="busy"
        @click="!busy && open({ accept: limits?.accept, multiple })"
      >
        <span
          class="bg-background dark:bg-accent flex size-11 items-center justify-center rounded-xl shadow-xs"
        >
          <!-- Shows that work goes on, so it spins without animation too. -->
          <Loader2 v-if="busy" class="size-5 animate-spin" />
          <UploadIcon v-else class="size-5" />
        </span>
        {{ busy ? "Uploading…" : "Drop or choose files" }}
      </Button>
    </div>
    <p v-if="error" role="alert" class="text-destructive px-1 text-xs">{{ error }}</p>
    <ScrollArea
      v-if="files.length"
      class="flex max-h-40 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
    >
      <ul class="flex flex-col gap-1">
        <li v-for="file in files" :key="file.id" class="flex items-center gap-3 rounded-xl p-2">
          <span
            class="bg-muted text-muted-foreground flex size-10 shrink-0 items-center justify-center rounded-xl"
          >
            <PaperclipIcon aria-hidden="true" class="size-5" />
          </span>
          <span class="min-w-0 flex-1 truncate text-sm font-medium" :title="file.name">
            {{ file.name }}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            class="aria-disabled:opacity-50"
            :aria-label="`Remove ${file.name}`"
            :aria-disabled="removing.has(file.id) || undefined"
            @click="remove(file)"
          >
            <Loader2 v-if="removing.has(file.id)" class="animate-spin" />
            <X v-else />
          </Button>
        </li>
      </ul>
    </ScrollArea>
  </DataGridPopoverEditor>
</template>
