import { tryOnMounted, tryOnScopeDispose, watchImmediate } from "@vueuse/core";
import { reactive, shallowReactive } from "vue";
import type { Ref } from "vue";

import type { FileUploadHandler, FileUploadSavedFile, FileUploadState } from "./types";

type Options = {
  upload: () => FileUploadHandler | undefined;
  onSuccess: (file: File, result: unknown) => void;
  onError: (file: File, error: unknown) => void;
};

/** Gives each file of the list an upload state, and starts or stops its upload. */
export function useFileUpload(files: Readonly<Ref<File[]>>, options: Options) {
  const states = shallowReactive(new Map<File, FileUploadState>());
  const controllers = new Map<File, AbortController>();
  const saved = new WeakMap<File, FileUploadSavedFile>();

  async function start(file: File) {
    const upload = options.upload();
    const state = states.get(file);
    if (!upload || !state) return;

    controllers.get(file)?.abort();
    const controller = new AbortController();
    controllers.set(file, controller);
    const { signal } = controller;
    Object.assign(state, { status: "uploading", progress: 0, error: undefined });

    try {
      const result = await upload(file, {
        signal,
        onProgress: (progress) => {
          // The bar never goes back, such as when a later phase counts from zero again.
          if (!signal.aborted) state.progress = Math.min(Math.max(progress, state.progress), 100);
        },
      });
      if (signal.aborted) return;
      Object.assign(state, { status: "success", progress: 100, result });
      options.onSuccess(file, result);
    } catch (error) {
      if (signal.aborted) return;
      state.status = "error";
      state.error = error instanceof Error ? error.message : "Upload failed";
      options.onError(file, error);
    }
  }

  function sync(list: File[]) {
    for (const file of states.keys()) {
      if (list.includes(file)) continue;
      controllers.get(file)?.abort();
      controllers.delete(file);
      states.delete(file);
    }
    for (const file of list) {
      if (states.has(file)) continue;
      const entry = saved.get(file);
      const state = reactive<FileUploadState>({
        status: "idle",
        progress: 0,
        saved: Boolean(entry),
      });
      states.set(file, state);

      if (!entry?.uploaded) {
        void start(file);
        continue;
      }
      // The server has it already. Report the first result again.
      Object.assign(state, { status: "success", progress: 100, result: entry.result });
      options.onSuccess(file, entry.result);
    }
  }

  // Uploads start on the client only.
  tryOnMounted(() => watchImmediate(() => [...files.value], sync));
  tryOnScopeDispose(() => controllers.forEach((controller) => controller.abort()));

  /** Call it before the file joins the list. */
  const remember = (entry: FileUploadSavedFile) => saved.set(entry.file, entry);

  return { states, retry: start, remember };
}
