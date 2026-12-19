import { isClient, useFetch } from "@vueuse/core";
import { type ComputedRef, computed, toValue, watch } from "vue";

import type {
  GitHubContributionsResponse,
  GitHubProfile,
  GitHubRepo,
  UseGithubOptions,
} from "./types";

const PROFILE_API = "https://api.github.com/users";
const REPOS_API = "https://api.github.com/repos";
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";
/** Milliseconds. For the repository request. */
const REPO_TIMEOUT = 3000;
/** Milliseconds to wait before each retry. */
const RETRY_DELAYS = [500, 1000];

/**
 * `fetch` that tries again after a network error or a server error (5xx). A 4xx, such as GitHub's
 * rate limit, stays the same on a retry. An aborted request is not retried.
 */
// oxlint-disable no-await-in-loop -- each try waits for the one before
async function fetchWithRetry(input: RequestInfo | URL, init?: RequestInit) {
  for (const delay of RETRY_DELAYS) {
    try {
      const response = await fetch(input, init);
      if (response.status < 500) return response;
    } catch (error) {
      if (init?.signal?.aborted) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  return fetch(input, init);
}

/** Gets JSON from `url`, and again when it changes. An empty `url` means no request. */
function useJson<T>(
  url: ComputedRef<string>,
  { headers, timeout }: { headers?: Record<string, string>; timeout?: number } = {},
) {
  const { data, error, isFetching } = useFetch(
    url,
    { headers },
    {
      fetch: fetchWithRetry,
      refetch: true,
      timeout,
      // No request on the server: it has a rate limit, and timers and aborts belong to the client.
      beforeFetch({ cancel }) {
        if (!isClient || !url.value) cancel();
      },
    },
  ).json<T>();

  // The old answer does not belong to the new URL.
  watch(url, () => (data.value = null));

  return {
    data,
    isLoading: computed(() => Boolean(url.value) && isFetching.value),
    isError: computed(() => Boolean(url.value) && Boolean(error.value)),
  };
}

const sum = (counts: number[]) => counts.reduce((total, count) => total + (Number(count) || 0), 0);

/**
 * A user's profile and contribution counts, and a repository such as `hetari/sulaf-ui`.
 * Only the inputs you give send requests.
 */
export function useGithub(options: UseGithubOptions) {
  const name = computed(() => encodeURIComponent(toValue(options.username)?.trim() ?? ""));
  const year = computed(() => String(toValue(options.year) || "last"));

  const profile = useJson<GitHubProfile>(
    computed(() => (name.value ? `${PROFILE_API}/${name.value}` : "")),
  );

  const contributions = useJson<GitHubContributionsResponse>(
    computed(() => {
      if (!name.value) return "";
      const endpoint = toValue(options.contributionsEndpoint);
      if (endpoint) {
        return endpoint
          .replaceAll("{username}", name.value)
          .replaceAll("{year}", encodeURIComponent(year.value));
      }
      const query = year.value === "all" ? "" : `?y=${encodeURIComponent(year.value)}`;
      return `${CONTRIBUTIONS_API}/${name.value}${query}`;
    }),
  );

  const repository = useJson<GitHubRepo>(
    computed(() => {
      const slug = (toValue(options.repo)?.trim() ?? "")
        .split("/")
        .map(encodeURIComponent)
        .join("/");
      const endpoint = toValue(options.repoEndpoint);
      if (endpoint) return endpoint.replaceAll("{repo}", slug);
      return slug ? `${REPOS_API}/${slug}` : "";
    }),
    { headers: { Accept: "application/vnd.github+json" }, timeout: REPO_TIMEOUT },
  );

  const contributionData = computed<Record<string, number>>(() => {
    // `flat(2)` takes a list of days and a list of weeks.
    const days = [contributions.data.value?.contributions ?? []].flat(2);
    return Object.fromEntries(
      days
        .filter((day) => day?.date)
        .map((day) => [day.date, day.count ?? day.contributionCount ?? 0]),
    );
  });

  const totalContributions = computed(() => {
    const response = contributions.data.value;
    if (!response) return 0;

    if (typeof response.totalContributions === "number") return response.totalContributions;
    const { total } = response;
    if (typeof total === "number") return total;
    if (!total) return sum(Object.values(contributionData.value));

    const ofYear = total[year.value] ?? (year.value === "last" ? total.lastYear : undefined);
    if (typeof ofYear === "number") return ofYear;
    // `lastYear` overlaps the calendar years, so it is not part of the sum.
    return sum(
      Object.entries(total).flatMap(([key, count]) => (key === "lastYear" ? [] : [count])),
    );
  });

  return {
    profile: profile.data,
    contributionData,
    totalContributions,
    repo: repository.data,
    stars: computed(() => {
      const count = repository.data.value?.stargazers_count;
      return typeof count === "number" ? count : null;
    }),
    isLoadingProfile: profile.isLoading,
    isLoadingContributions: contributions.isLoading,
    isLoadingRepo: repository.isLoading,
    isProfileError: profile.isError,
    isContributionsError: contributions.isError,
    isRepoError: repository.isError,
  };
}
