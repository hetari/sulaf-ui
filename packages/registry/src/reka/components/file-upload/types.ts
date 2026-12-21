import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type FileUploadStatus = "idle" | "uploading" | "success" | "error";

export type FileUploadState = {
  status: FileUploadStatus;
  /** From `0` to `100`. */
  progress: number;
  /** Why the upload failed. */
  error?: string;
  /** What `upload` returned. */
  result?: unknown;
  /** The file came from saved files. */
  saved?: boolean;
};

export type FileUploadRejectReason = "type" | "size" | "count" | "duplicate" | "custom";

export type FileUploadRejection = {
  file: File;
  reason: FileUploadRejectReason;
  /** The text that `validate` returned. */
  message?: string;
};

export type FileUploadHandlerOptions = {
  /** Aborts when the file is removed, or when the component goes away. */
  signal: AbortSignal;
  /** Reports the progress, from `0` to `100`. A value below the last one is ignored. */
  onProgress: (progress: number) => void;
};

export type FileUploadHandler = (file: File, options: FileUploadHandlerOptions) => Promise<unknown>;

/** A file from a library, with what is already known about its upload. */
export type FileUploadSavedFile = {
  file: File;
  /** The server already has the file, so it is not sent again. */
  uploaded: boolean;
  /** What `upload` returned the first time. */
  result?: unknown;
};

/** How many files the last change added, removed, and rejected. */
export type FileUploadChange = { added: number; removed: number; rejected: number };

export type FileUploadProps = PrimitiveProps & {
  /** The chosen files. Use `v-model`. */
  modelValue?: File[];
  /** File types to allow, such as `"image/*,.pdf"`. */
  accept?: string;
  /** The most files the list can hold. */
  maxFiles?: number;
  /** The largest size of one file, in bytes. */
  maxSize?: number;
  /** Allows more than one file. If false, a new file replaces the old one. */
  multiple?: boolean;
  /** Blocks changes. */
  disabled?: boolean;
  /** A form needs a file before it sends. */
  required?: boolean;
  /** Name sent with a form. */
  name?: string;
  /** Your own check. Return a message to reject the file. */
  validate?: (file: File) => string | undefined;
  /** Sends one file. It runs for each new file. */
  upload?: FileUploadHandler;
  /** The text for screen readers when the list changes. */
  getAnnouncement?: (change: FileUploadChange) => string;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type FileUploadEmits = {
  /** The list changed. */
  "update:modelValue": [files: File[]];
  /** Some files were not allowed. */
  reject: [rejections: FileUploadRejection[]];
  /** An upload worked. The second value is what `upload` gave. */
  success: [file: File, result: unknown];
  /** An upload failed. */
  error: [file: File, error: unknown];
};

export type FileUploadPartProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

export type FileUploadButtonProps = PrimitiveProps & {
  variant?: ButtonVariants["variant"];
  size?: ButtonVariants["size"];
  disabled?: boolean;
  class?: HTMLAttributes["class"];
};

export type FileUploadItemProps = FileUploadPartProps & {
  /** The file of this row. */
  file: File;
};
