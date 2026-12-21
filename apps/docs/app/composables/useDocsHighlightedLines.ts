import {
  type HighlightedToken,
  highlightCode,
  useHighlightedCode,
} from "@sulaf/ui/components/ui/code-block";
import type { MaybeRefOrGetter } from "vue";
import { computed, shallowRef, toValue } from "vue";

import { withReadableColors } from "~/lib/shiki-contrast";

function tokensAreHighlighted(line: HighlightedToken[]) {
  return line.some((token) => token.htmlStyle);
}

/** SSR-safe Shiki lines for docs code blocks (matches @sulaf/ui tokens through hydration). */
export function useDocsHighlightedLines(
  code: MaybeRefOrGetter<string>,
  language: MaybeRefOrGetter<string>,
) {
  const trimmedCode = computed(() => toValue(code).trimEnd());
  const lang = computed(() => toValue(language));

  // Not useState: tokens in the payload add hundreds of kB to a page with many code blocks.
  // The server and the browser each highlight the same code.
  const ssrLines = shallowRef<HighlightedToken[][] | null>(null);

  const nuxtApp = useNuxtApp();
  const hydrateTokens = shallowRef(nuxtApp.isHydrating);

  if (import.meta.client) {
    nuxtApp.hooks.hookOnce("app:suspense:resolve", () => {
      hydrateTokens.value = false;
    });
  }

  const clientLines = useHighlightedCode(
    () => trimmedCode.value,
    () => lang.value,
  );

  /** Await before the first render, so the browser hydrates the same tokens as the server. */
  async function primeSsrLines() {
    ssrLines.value = await highlightCode(trimmedCode.value, lang.value).catch(() => null);
  }

  const highlighted = computed(() => {
    const client = clientLines.value;
    const ssr = ssrLines.value;
    if (hydrateTokens.value) {
      if (ssr) return ssr;
      return client;
    }
    if (client.some(tokensAreHighlighted)) return client;
    if (ssr) return ssr;
    return client;
  });

  const lines = computed(() => withReadableColors(highlighted.value));

  return { lines, primeSsrLines };
}
