import { useMotionValue, useMotionValueEvent, useSpring } from "motion-v";
import {
  type MaybeRefOrGetter,
  type Ref,
  computed,
  inject,
  nextTick,
  provide,
  ref,
  toValue,
  watch,
  watchEffect,
} from "vue";

import type { NumberFormatter } from "../sliding-number";
import { type GitHubStarsContext, githubStarsContextKey } from "./context";

export async function fetchGitHubStarsFromUrl(
  url: string,
  init?: RequestInit,
): Promise<number | null> {
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(3000),
      ...init,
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

export type UseGitHubStarsProviderOptions = {
  username?: string;
  repo?: string;
  value?: number;
  delay?: number;
  formatter?: NumberFormatter;
};

export function useGitHubStarsProvider(options: MaybeRefOrGetter<UseGitHubStarsProviderOptions>) {
  const stars = ref(0);
  const displayStars = ref(0);
  const isLoading = ref(true);

  watch(
    () => toValue(options).value,
    (value) => {
      if (value !== undefined) {
        stars.value = value;
        isLoading.value = false;
      }
    },
    { immediate: true },
  );

  watch(
    () => stars.value,
    () => {
      displayStars.value = 0;
    },
  );

  watchEffect((onCleanup) => {
    const { value, username, repo, delay = 0 } = toValue(options);
    if (value !== undefined) return;

    if (!username || !repo) {
      isLoading.value = false;
      return;
    }

    if (typeof window === "undefined") {
      isLoading.value = false;
      return;
    }

    isLoading.value = true;
    const controller = new AbortController();
    const timeout = globalThis.setTimeout(() => {
      fetchGitHubRepoStars(username, repo, { signal: controller.signal })
        .then((count) => {
          if (count != null) {
            stars.value = count;
          }
          isLoading.value = false;
        })
        .catch(() => {
          if (!controller.signal.aborted) isLoading.value = false;
        });
    }, delay);

    onCleanup(() => {
      clearTimeout(timeout);
      controller.abort();
    });
  });

  const formatter = computed(() => toValue(options).formatter);

  const isComplete = computed(() => displayStars.value === stars.value && stars.value > 0);

  const context: GitHubStarsContext = {
    stars,
    displayStars,
    isLoading,
    isComplete,
    formatter,
    setDisplayStars: (value: number) => {
      displayStars.value = value;
    },
  };

  provide(githubStarsContextKey, context);
  return context;
}

export function useGitHubStarsContext(): GitHubStarsContext {
  const context = inject(githubStarsContextKey, null);
  if (!context) throw new Error("useGitHubStarsContext must be used within GitHubStars");
  return context;
}

export function useAnimatedStarCount(starsSource: Ref<number>) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 90, damping: 50 });
  const current = ref(0);

  useMotionValueEvent(spring, "change", (value) => {
    current.value = Math.round(value);
  });
  current.value = Math.round(spring.get());

  watch(
    starsSource,
    async (target) => {
      motionValue.set(0);
      current.value = 0;
      await nextTick();
      motionValue.set(target);
    },
    { immediate: true },
  );

  return current;
}
