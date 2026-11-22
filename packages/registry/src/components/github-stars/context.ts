import type { InjectionKey, Ref } from "vue";

import type { NumberFormatter } from "../sliding-number";

export type GitHubStarsContext = {
  stars: Ref<number>;
  displayStars: Ref<number>;
  isLoading: Ref<boolean>;
  isComplete: Ref<boolean>;
  formatter: Ref<NumberFormatter | undefined>;
  setDisplayStars: (value: number) => void;
};

export const githubStarsContextKey: InjectionKey<GitHubStarsContext> = Symbol("sulaf.github-stars");
