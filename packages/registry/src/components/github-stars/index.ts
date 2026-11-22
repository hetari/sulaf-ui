import {
  type CreateNumberFormatterOptions,
  type NumberFormatter,
  createNumberFormatter,
  numberFormatters,
} from "../sliding-number/useSlidingNumber";

export { default as GitHubStars } from "./GitHubStars.vue";
export { default as GitHubStarsNumber } from "./GitHubStarsNumber.vue";
export { default as GitHubStarsIcon } from "./GitHubStarsIcon.vue";
export { default as GitHubStarsParticles } from "./GitHubStarsParticles.vue";
export { default as GitHubStarsLogo } from "./GitHubStarsLogo.vue";
export {
  fetchGitHubRepoStars,
  fetchGitHubStarsFromUrl,
  useAnimatedStarCount,
  useGitHubStarsContext,
  useGitHubStarsProvider,
} from "./useGitHubStars";
export type { GitHubStarsContext } from "./context";
export { item } from "./item";

export {
  createNumberFormatter,
  numberFormatters,
  type CreateNumberFormatterOptions,
  type NumberFormatter,
};
