import { previewVueLoaders } from "~/generated/preview-globs";

/** Loads every demo while the browser is idle, so a component page opens at once. */
export default defineNuxtPlugin(() => {
  onNuxtReady(async () => {
    for (const [file, load] of Object.entries(previewVueLoaders)) {
      if (!file.includes("/examples/")) continue;
      // One for each idle moment. All at once stalls the first scroll.
      // oxlint-disable-next-line no-await-in-loop -- one after another on purpose
      await new Promise((resolve) => requestIdleCallback(resolve));
      // A demo that fails here fails again, with an error, on its own page.
      // oxlint-disable-next-line no-await-in-loop -- one after another on purpose
      await load().catch(() => {});
    }
  });
});
