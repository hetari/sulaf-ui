import type { InjectionKey, Ref } from "vue";

export type GitHubStarsStarState = {
  color?: string;
  size: number;
  delay: number;
  duration: number;
  isFull: boolean;
};

export type GitHubStarsContext = {
  stars: Ref<number>;
  /** Counts up from 0 to `stars`; drives the star fill and the particles. */
  displayStars: Ref<number>;
  isLoading: Ref<boolean>;
  isComplete: Ref<boolean>;
  /** Set by `GitHubStarsIcon`, so the particles can match it. */
  star: Ref<GitHubStarsStarState | undefined>;
};

export const githubStarsContextKey: InjectionKey<GitHubStarsContext> = Symbol("sulaf.github-stars");
