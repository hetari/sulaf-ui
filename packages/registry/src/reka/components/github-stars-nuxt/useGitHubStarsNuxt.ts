import { StorageSerializers, useLocalStorage, useMounted } from "@vueuse/core";
import { useRuntimeConfig } from "nuxt/app";
import { computed, watch } from "vue";

import { useGithub } from "../../../shared/hooks/use-github";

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

  // A fresh count needs no request. A failed request, such as a rate limit, keeps the old count.
  const { stars: fetched } = useGithub({
    repoEndpoint: isFreshCache(cached.value) ? undefined : apiUrl,
  });

  watch(fetched, (count) => {
    if (count !== null) cached.value = { count, timestamp: Date.now() };
  });

  // The server has no localStorage, so the first client render must not use it either.
  const mounted = useMounted();

  const stars = computed(() =>
    mounted.value ? (fetched.value ?? cached.value?.count ?? null) : null,
  );

  return { stars };
}
