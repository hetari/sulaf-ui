import type { HTMLAttributes } from "vue";

export type FileLibraryEntry = {
  id: string;
  file: File;
  /** The server has the file, so it is not sent again. */
  uploaded: boolean;
  /** What `upload` returned. */
  result?: unknown;
  savedAt: number;
  expiresAt: number;
};

export type FileLibraryProps = {
  /** Files with the same key share one library. */
  storageKey?: string;
  /** How long a file stays, in milliseconds. */
  duration?: number;
  class?: HTMLAttributes["class"];
};
