import {
  TransitionPresets,
  isClient,
  useMounted,
  usePreferredReducedMotion,
  useTimeoutFn,
  useTransition,
  watchImmediate,
} from "@vueuse/core";
import { type Color, colorToString } from "reka-ui";
import { type MaybeRefOrGetter, computed, inject, provide, ref, toValue, watch } from "vue";

import { useGithub } from "../../../shared/hooks/use-github";
import { type GitHubStarsContext, githubStarsContextKey } from "./context";
import type { UseGitHubStarsProviderOptions } from "./types";

/** Milliseconds. The same length as NumberFlow's default, so the star fills as the number lands. */
const COUNT_DURATION = 900;
/** Milliseconds. Waits for typing to stop, so a bound input does not use up the API rate limit. */
const FETCH_DEBOUNCE = 500;

export function useGitHubStarsProvider(options: MaybeRefOrGetter<UseGitHubStarsProviderOptions>) {
  const stars = ref(0);
  const isLoading = ref(true);
  const starColor = ref<string>();
  // Set after the wait below, which is what starts a request.
  const query = ref("");
  const github = useGithub({ repo: query });

  // A failed request keeps the old count.
  watch([github.stars, github.isRepoError], ([count, isError]) => {
    if (count !== null) stars.value = count;
    if (count !== null || isError) isLoading.value = false;
  });

  // One getter per field: a change to one option must not fetch again.
  watchImmediate(
    [
      () => toValue(options).value,
      () => toValue(options).username,
      () => toValue(options).repo,
      () => toValue(options).delay ?? 0,
    ],
    ([value, username, repo, delay], _, onCleanup) => {
      query.value = "";
      const fixed = value !== undefined;
      // A fixed value with no delay is set at once, so the server renders it too.
      if (fixed && delay <= 0) {
        stars.value = value;
        isLoading.value = false;
        return;
      }

      isLoading.value = fixed || Boolean(username && repo);
      // The server has no timers; it renders the same loading state as the client.
      if (!isLoading.value || !isClient) return;

      const { stop } = useTimeoutFn(
        () => {
          if (!fixed) {
            query.value = `${username}/${repo}`;
            return;
          }
          stars.value = value;
          isLoading.value = false;
        },
        fixed ? delay * 1000 : Math.max(delay * 1000, FETCH_DEBOUNCE),
      );

      onCleanup(stop);
    },
  );

  const mounted = useMounted();
  const motion = usePreferredReducedMotion();
  const animated = computed(() => !toValue(options).disableAnimation && motion.value !== "reduce");
  // Counts from 0 after mount, then from the old count to the new one.
  const displayStars = useTransition(() => (mounted.value || !animated.value ? stars.value : 0), {
    duration: COUNT_DURATION,
    easing: TransitionPresets.easeOutCubic,
    disabled: computed(() => !animated.value),
  });
  const isComplete = computed(() => displayStars.value === stars.value && stars.value > 0);

  const context: GitHubStarsContext = {
    stars,
    displayStars,
    isLoading,
    isComplete,
    animated,
    starColor,
  };

  provide(githubStarsContextKey, context);
  return context;
}

export function useGitHubStarsContext(): GitHubStarsContext {
  const context = inject(githubStarsContextKey, null);
  if (!context) throw new Error("useGitHubStarsContext must be used within GitHubStars");
  return context;
}

/** CSS color from a string or a Reka UI `Color`. */
export function toCssColor(color?: string | Color) {
  return typeof color === "object" ? colorToString(color) : color;
}
