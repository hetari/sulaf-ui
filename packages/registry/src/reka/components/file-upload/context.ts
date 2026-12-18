import { createContext } from "reka-ui";
import type { ComputedRef, Ref, ShallowRef } from "vue";

import type { FileUploadRejection, FileUploadSavedFile, FileUploadState } from "./types";

export type FileUploadContext = {
  files: Ref<File[]>;
  states: Map<File, FileUploadState>;
  rejections: ShallowRef<FileUploadRejection[]>;
  disabled: Ref<boolean>;
  multiple: Ref<boolean>;
  /** `false` with `disableAnimation`, or when the user asks for reduced motion. */
  animated: ComputedRef<boolean>;
  /** For CSS motion, which follows reduced motion on its own. */
  disableAnimation: Ref<boolean | undefined>;
  open: () => void;
  add: (files: File[]) => void;
  remove: (file: File) => void;
  clear: () => void;
  retry: (file: File) => void;
  /** Adds a file from a library. It is not uploaded again. */
  addSaved: (entry: FileUploadSavedFile) => void;
  /** The saved file that is being dragged to the dropzone. */
  dragged: ShallowRef<FileUploadSavedFile | null>;
  /** `true` when `upload` is set. */
  uploads: Ref<boolean>;
};

export type FileUploadItemContext = {
  file: Ref<File>;
  state: ComputedRef<FileUploadState>;
};

export const [injectFileUploadContext, provideFileUploadContext] =
  createContext<FileUploadContext>("FileUpload");

export const [injectFileUploadItemContext, provideFileUploadItemContext] =
  createContext<FileUploadItemContext>("FileUploadItem");
