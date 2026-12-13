import { createSharedComposable, tryOnMounted } from "@vueuse/core";
import { ref } from "vue";

function detectMac(): boolean {
  if (typeof navigator === "undefined") return false;

  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  // `userAgentData` is Chromium only. It says "macOS", and the user agent says "Macintosh".
  // Do not match "Mac" alone: the iPhone user agent says "like Mac OS X".
  // Fallback: userAgent (universal, not deprecated). `||` also covers an empty platform.
  const platform = String(nav.userAgentData?.platform || nav.userAgent);
  return platform === "macOS" || platform.includes("Macintosh");
}

/**
 * Shared Mac detection for keyboard hints (⌘ vs Ctrl).
 * SSR-safe: stays false until the client mounts, so server and client markup match.
 */
export const useIsMac = createSharedComposable(() => {
  const isMac = ref(false);

  // Outside a component there is no mount to wait for, so it detects right away.
  tryOnMounted(() => {
    isMac.value = detectMac();
  });

  return isMac;
});
