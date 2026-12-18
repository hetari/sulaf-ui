<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import {
  useEventListener,
  useFileDialog,
  useLiveAnnouncer,
  usePreferredReducedMotion,
} from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed, shallowRef, toRef, useTemplateRef, watch } from "vue";
import type { ShallowRef } from "vue";

import { provideFileUploadContext } from "./context";
import { getFileKey, isAccepted } from "./files";
import type {
  FileUploadChange,
  FileUploadEmits,
  FileUploadProps,
  FileUploadRejection,
  FileUploadSavedFile,
} from "./types";
import { useFileUpload } from "./useFileUpload";

const props = withDefaults(defineProps<FileUploadProps>(), {
  maxFiles: Number.POSITIVE_INFINITY,
  maxSize: Number.POSITIVE_INFINITY,
  multiple: false,
  disabled: false,
  required: false,
  getAnnouncement: ({ added, removed, rejected }: FileUploadChange) =>
    [
      added && `${added} ${added === 1 ? "file" : "files"} added.`,
      removed && `${removed} ${removed === 1 ? "file" : "files"} removed.`,
      rejected && `${rejected} ${rejected === 1 ? "file" : "files"} not allowed.`,
    ]
      .filter(Boolean)
      .join(" "),
});
const emit = defineEmits<FileUploadEmits>();
const model = defineModel<File[]>({ default: () => [] });
defineSlots<{
  /** The parts. */
  default?: (props: { files: File[]; rejections: FileUploadRejection[] }) => unknown;
}>();

const rejections = shallowRef<FileUploadRejection[]>([]);
const { states, retry, remember } = useFileUpload(model, {
  upload: () => props.upload,
  onSuccess: (file, result) => emit("success", file, result),
  onError: (file, error) => emit("error", file, error),
});

const { polite } = useLiveAnnouncer();
function announce(added: number, removed: number, rejected: number) {
  polite(props.getAnnouncement({ added, removed, rejected }));
}

function check(file: File, list: File[]): Omit<FileUploadRejection, "file"> | undefined {
  if (!isAccepted(file, props.accept)) return { reason: "type" };
  if (file.size > props.maxSize) return { reason: "size" };
  const message = props.validate?.(file);
  if (message) return { reason: "custom", message };
  if (list.some((other) => getFileKey(other) === getFileKey(file))) return { reason: "duplicate" };
  if (list.length >= props.maxFiles) return { reason: "count" };
}

function add(files: File[]) {
  if (props.disabled || !files.length) return;

  // Without `multiple`, a new file takes the place of the old one.
  const next = props.multiple ? [...model.value] : [];
  const added: File[] = [];
  const rejected: FileUploadRejection[] = [];

  for (const file of files) {
    const problem =
      !props.multiple && added.length ? { reason: "count" as const } : check(file, next);
    if (problem) {
      rejected.push({ file, ...problem });
      continue;
    }
    next.push(file);
    added.push(file);
  }

  rejections.value = rejected;
  if (rejected.length) emit("reject", rejected);
  if (added.length) {
    model.value = next;
  }
  announce(added.length, 0, rejected.length);
}

const dragged = shallowRef<FileUploadSavedFile | null>(null);
function addSaved(entry: FileUploadSavedFile) {
  remember(entry);
  add([entry.file]);
}

function remove(file: File) {
  rejections.value = [];
  model.value = model.value.filter((other) => other !== file);
  announce(0, 1, 0);
}

function clear() {
  const count = model.value.length;
  rejections.value = [];
  model.value = [];
  if (count) announce(0, count, 0);
}

const input = useTemplateRef<HTMLInputElement>("input");
const dialog = useFileDialog({
  // VueUse types the element without `null`, which it handles.
  input: input as ShallowRef<HTMLInputElement>,
  accept: toRef(() => props.accept ?? ""),
  multiple: toRef(props, "multiple"),
});
dialog.onChange((list) => {
  if (list?.length) add(Array.from(list));
  syncInput();
});

// A form sends what the input holds, so it must match the list.
function syncInput() {
  if (!input.value || typeof DataTransfer === "undefined") return;
  const transfer = new DataTransfer();
  model.value.forEach((file) => transfer.items.add(file));
  input.value.files = transfer.files;
}
watch(() => [...model.value], syncInput, { flush: "post" });
useEventListener(() => input.value?.form, "reset", clear);

const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !props.disableAnimation && reducedMotion.value !== "reduce");

provideFileUploadContext({
  files: model,
  states,
  rejections,
  disabled: toRef(props, "disabled"),
  multiple: toRef(props, "multiple"),
  animated,
  disableAnimation: toRef(props, "disableAnimation"),
  open: () => {
    if (!props.disabled) dialog.open();
  },
  add,
  remove,
  clear,
  retry: (file) => void retry(file),
  addSaved,
  dragged,
  uploads: toRef(() => Boolean(props.upload)),
});

defineExpose({ open: () => dialog.open(), add, remove, clear, retry });
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="file-upload"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'flex w-full flex-col gap-2',
        // A panel joins the dropzone, and both sit on one surface.
        'has-data-[slot=file-upload-panel]:gap-0 has-data-[slot=file-upload-panel]:rounded-2xl has-data-[slot=file-upload-panel]:bg-muted/40',
        props.class,
      )
    "
  >
    <slot :files="model" :rejections="rejections" />
    <input
      ref="input"
      type="file"
      class="sr-only"
      tabindex="-1"
      aria-hidden="true"
      :name="name"
      :required="required && !model.length"
      :disabled="disabled"
    />
  </Primitive>
</template>
