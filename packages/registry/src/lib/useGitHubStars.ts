import { useLocalStorage } from "@vueuse/core";
import { useAsyncData, useRuntimeConfig } from "nuxt/app";
import { computed, watch } from "vue";

import { fetchGitHubStarsFromUrl } from "../components/github-stars/useGitHubStars";

const CACHE_KEY = "github-stargazers-cache";
const CACHE_TTL_MS = 1000 * 60 * 30;

type StarCache = { count: number; timestamp: number };

export type UseGitHubStarsOptions = {
  /** GitHub REST repo URL, e.g. `https://api.github.com/repos/owner/repo` */
  apiUrl: string;
};

function resolveApiUrl(fallback: string): string {
  const override = useRuntimeConfig().public.githubRepo as string | undefined;
  const slug = override?.trim();
  if (slug) return `https://api.github.com/repos/${slug}`;
  return fallback;
}

export function useGitHubStars(options: UseGitHubStarsOptions) {
  const cached = useLocalStorage<StarCache | null>(CACHE_KEY, null);
  const apiUrl = resolveApiUrl(options.apiUrl);

  const { data } = useAsyncData(
    "github-stars",
    async () => {
      const stars = await fetchGitHubStarsFromUrl(apiUrl);
      return { stars };
    },
    {
      default: () => ({ stars: null as number | null }),
      getCachedData(key, nuxtApp) {
        const mem = nuxtApp.payload.data[key] ?? nuxtApp.static.data[key];
        if (mem && typeof mem.stars === "number") return mem;
        if (
          import.meta.client &&
          cached.value &&
          Date.now() - cached.value.timestamp < CACHE_TTL_MS
        ) {
          return { stars: cached.value.count };
        }
      },
    },
  );

  watch(
    () => data.value?.stars,
    (stars) => {
      if (typeof stars === "number") {
        cached.value = { count: stars, timestamp: Date.now() };
      }
    },
  );

  const stars = computed(() => data.value?.stars ?? cached.value?.count ?? null);

  return { stars };
}
