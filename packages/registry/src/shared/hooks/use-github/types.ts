import type { MaybeRefOrGetter } from "vue";

/** The fields this item uses from `GET https://api.github.com/users/{username}`. */
export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  location: string | null;
  blog: string | null;
  company: string | null;
  followers: number;
  following: number;
  public_repos: number;
  public_gists: number;
  twitter_username: string | null;
  html_url: string;
}

export interface GitHubContributionDay {
  /** `YYYY-MM-DD` */
  date: string;
  count?: number;
  level?: number;
  contributionCount?: number;
  color?: string;
  contributionLevel?: string;
}

export interface GitHubContributionsResponse {
  /** A list of days, or a list of weeks. */
  contributions: GitHubContributionDay[] | GitHubContributionDay[][];
  total?: number | Record<string, number>;
  totalContributions?: number;
}

/** The fields this item uses from `GET https://api.github.com/repos/{owner}/{name}`. */
export interface GitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
}

export interface UseGithubOptions {
  /** User whose profile and contributions to get. */
  username?: MaybeRefOrGetter<string | undefined>;
  /** Repository to get, as `owner/name`. */
  repo?: MaybeRefOrGetter<string | undefined>;
  /** `"last"` (the last 12 months, the default), `"all"`, or a year. */
  year?: MaybeRefOrGetter<string | number | undefined>;
  /** Your own contributions URL. `{username}` and `{year}` are filled in. */
  contributionsEndpoint?: MaybeRefOrGetter<string | undefined>;
  /** Your own URL for the repository, in place of the GitHub API. `{repo}` is filled in. */
  repoEndpoint?: MaybeRefOrGetter<string | undefined>;
}
