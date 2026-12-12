import { StorageSerializers, useLocalStorage, useMounted } from "@vueuse/core";
import { useAsyncData, useRuntimeConfig } from "nuxt/app";
import { computed, watch } from "vue";

import { fetchGitHubStarsFromUrl } from "../github-stars/useGitHubStars";

const CACHE_TTL_MS = 1000 * 60 * 30;
const GITHUB_REPOS_API_PREFIX = "https://api.github.com/repos/";

type StarCache = { count: number; timestamp: number };

export type UseGitHubStarsOptions = {
  /** GitHub REST repo URL, e.g. `https://api.github.com/repos/owner/repo` */
  apiUrl: string;
};

function cacheStorageKey(apiUrl: string): string {
  const slug = apiUrl.startsWith(GITHUB_REPOS_API_PREFIX)
    ? apiUrl.slice(GITHUB_REPOS_API_PREFIX.length)
    : apiUrl;
  return `github-stargazers-cache:${slug}`;
}

function resolveApiUrl(fallback: string): string {
  const override = useRuntimeConfig().public.githubRepo as string | undefined;
  const slug = override?.trim();
  if (slug) return `https://api.github.com/repos/${slug}`;
  return fallback;
}

function isFreshCache(entry: StarCache | null | undefined): entry is StarCache {
  return Boolean(entry && Date.now() - entry.timestamp < CACHE_TTL_MS);
}

export function useGitHubStars(options: UseGitHubStarsOptions) {
  const apiUrl = resolveApiUrl(options.apiUrl);
  // With a `null` default, VueUse can't tell that the value is an object.
  const cached = useLocalStorage<StarCache | null>(cacheStorageKey(apiUrl), null, {
    serializer: StorageSerializers.object,
  });

  const { data } = useAsyncData(
    `github-stars:${apiUrl}`,
    // A failed request, such as a rate limit, keeps the old count.
    async () => ({
      stars: (await fetchGitHubStarsFromUrl(apiUrl)) ?? cached.value?.count ?? null,
    }),
    {
      server: false,
      lazy: true,
      default: () => ({ stars: null as number | null }),
      getCachedData(key, nuxtApp) {
        const mem = nuxtApp.payload.data[key] ?? nuxtApp.static.data[key];
        if (mem && typeof mem.stars === "number") return mem;
        if (import.meta.client && isFreshCache(cached.value)) {
          return { stars: cached.value.count };
        }
      },
      enabled: computed(() => import.meta.client && Boolean(apiUrl) && !isFreshCache(cached.value)),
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

  // The server has no localStorage, so the first client render must not use it either.
  const mounted = useMounted();

  const stars = computed(() =>
    mounted.value ? (data.value?.stars ?? cached.value?.count ?? null) : null,
  );

  return { stars };
}
