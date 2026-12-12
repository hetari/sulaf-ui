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
import {
  type MaybeRefOrGetter,
  type Ref,
  computed,
  inject,
  provide,
  ref,
  shallowRef,
  toValue,
} from "vue";

import {
  type GitHubStarsContext,
  type GitHubStarsStarState,
  githubStarsContextKey,
} from "./context";
import type { UseGitHubStarsProviderOptions } from "./types";

/** Milliseconds. The same length as NumberFlow's default, so the star fills as the number lands. */
const COUNT_DURATION = 900;
/** Milliseconds. Waits for typing to stop, so a bound input does not use up the API rate limit. */
const FETCH_DEBOUNCE = 500;

export async function fetchGitHubStarsFromUrl(
  url: string,
  init?: RequestInit,
): Promise<number | null> {
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      ...init,
      // A caller's signal adds to the 3 s timeout; it does not replace it.
      signal: init?.signal
        ? AbortSignal.any([init.signal, AbortSignal.timeout(3000)])
        : AbortSignal.timeout(3000),
    });
    if (!response.ok) return null;
    const data: { stargazers_count?: unknown } = await response.json();
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

export async function fetchGitHubRepoStars(
  username: string,
  repo: string,
  init?: RequestInit,
): Promise<number | null> {
  return fetchGitHubStarsFromUrl(`https://api.github.com/repos/${username}/${repo}`, init);
}

export function useGitHubStarsProvider(options: MaybeRefOrGetter<UseGitHubStarsProviderOptions>) {
  const stars = ref(0);
  const isLoading = ref(true);
  const star = shallowRef<GitHubStarsStarState>();

  // One getter per field: a change to one option must not fetch again.
  watchImmediate(
    [
      () => toValue(options).value,
      () => toValue(options).username,
      () => toValue(options).repo,
      () => toValue(options).delay ?? 0,
    ],
    ([value, username, repo, delay], _, onCleanup) => {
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

      const controller = new AbortController();
      const { stop } = useTimeoutFn(
        async () => {
          const count =
            value ?? (await fetchGitHubRepoStars(username!, repo!, { signal: controller.signal }));
          if (controller.signal.aborted) return;
          if (count != null) stars.value = count;
          isLoading.value = false;
        },
        fixed ? delay * 1000 : Math.max(delay * 1000, FETCH_DEBOUNCE),
      );

      onCleanup(() => {
        stop();
        controller.abort();
      });
    },
  );

  const displayStars = useAnimatedStarCount(stars);
  const isComplete = computed(() => displayStars.value === stars.value && stars.value > 0);

  const context: GitHubStarsContext = {
    stars,
    displayStars,
    isLoading,
    isComplete,
    star,
  };

  provide(githubStarsContextKey, context);
  return context;
}

export function useGitHubStarsContext(): GitHubStarsContext {
  const context = inject(githubStarsContextKey, null);
  if (!context) throw new Error("useGitHubStarsContext must be used within GitHubStars");
  return context;
}

/** Counts from 0 after mount, then from the old count to the new one. `delay` and `duration` are in seconds. */
export function useAnimatedStarCount(
  starsSource: Ref<number>,
  options: { delay?: MaybeRefOrGetter<number>; duration?: MaybeRefOrGetter<number> } = {},
) {
  const mounted = useMounted();
  const motion = usePreferredReducedMotion();

  return useTransition(() => (mounted.value ? starsSource.value : 0), {
    delay: computed(() => toValue(options.delay ?? 0) * 1000),
    duration: computed(() => {
      const seconds = toValue(options.duration);
      return seconds === undefined ? COUNT_DURATION : seconds * 1000;
    }),
    easing: TransitionPresets.easeOutCubic,
    disabled: computed(() => motion.value === "reduce"),
  });
}

/** CSS color from a string or a Reka UI `Color`. */
export function toCssColor(color?: string | Color) {
  return typeof color === "object" ? colorToString(color) : color;
}
