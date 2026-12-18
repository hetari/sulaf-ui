import type { InjectionKey, Ref } from "vue";

export type GitHubStarsContext = {
  stars: Ref<number>;
  /** Counts up from 0 to `stars`; drives the star fill and the particles. */
  displayStars: Ref<number>;
  isLoading: Ref<boolean>;
  isComplete: Ref<boolean>;
  /** False with `disableAnimation` or reduced motion. */
  animated: Ref<boolean>;
  /** Set by `GitHubStarsIcon`, so the particles can match it. */
  starColor: Ref<string | undefined>;
};

export const githubStarsContextKey: InjectionKey<GitHubStarsContext> = Symbol("sulaf.github-stars");
