import { tryOnMounted, useIntervalFn } from "@vueuse/core";
import { createStore, delMany, entries, set } from "idb-keyval";
import type { UseStore } from "idb-keyval";
import { shallowRef, toValue, watch } from "vue";
import type { MaybeRefOrGetter } from "vue";

import { getFileKey } from "../file-upload";
import type { FileLibraryEntry } from "./types";

let store: UseStore | undefined;
const getStore = () => (store ??= createStore("sulaf-file-library", "files"));

/** Keeps files in IndexedDB until they expire. */
export function useFileLibrary(key: MaybeRefOrGetter<string>, duration: MaybeRefOrGetter<number>) {
  const files = shallowRef<FileLibraryEntry[]>([]);
  /** True after the first read, so an empty list is known to be empty. */
  const loaded = shallowRef(false);

  // Private windows and a full disk make IndexedDB fail. Uploading still has to work.
  async function run(task: () => Promise<unknown>) {
    if (typeof indexedDB === "undefined") return;
    try {
      await task();
    } catch (error) {
      console.warn("[file-library] Saved files are not available.", error);
    }
  }

  async function refresh() {
    await run(async () => {
      const now = Date.now();
      const all = await entries<string, FileLibraryEntry>(getStore());
      const expired = all.filter(([, value]) => value.expiresAt <= now).map(([id]) => id);
      if (expired.length) await delMany(expired, getStore());

      const prefix = `${toValue(key)}/`;
      files.value = all
        .map(([, value]) => value)
        .filter((value) => value.expiresAt > now && value.id.startsWith(prefix))
        .sort((a, b) => b.savedAt - a.savedAt);
    });
    loaded.value = true;
  }

  async function save(file: File, uploaded: boolean, result?: unknown) {
    const id = `${toValue(key)}/${getFileKey(file)}`;
    const savedAt = Date.now();
    const entry = { id, file, uploaded, result, savedAt, expiresAt: savedAt + toValue(duration) };

    await run(async () => {
      try {
        await set(id, entry, getStore());
      } catch {
        // The result cannot be stored, so this file has to be uploaded again next time.
        await set(id, { ...entry, uploaded: false, result: undefined }, getStore());
      }
    });
    await refresh();
  }

  async function forget(ids = files.value.map((entry) => entry.id)) {
    await run(() => delMany(ids, getStore()));
    await refresh();
  }

  tryOnMounted(refresh);
  watch(() => toValue(key), refresh);
  // Drops files that expire while the page is open.
  useIntervalFn(refresh, 30_000);

  return { files, loaded, save, forget, refresh };
}
