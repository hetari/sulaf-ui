import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "github-stars",
  title: "GitHub Stars",
  categories: ["data-display"],
  description: "Animated GitHub star count with fill icon and count-up.",

  meta: {
    docs: {
      anatomy: `<GitHubStars>
  <GitHubStarsLogo />
  <GitHubStarsNumber />
  <GitHubStarsParticles>
    <GitHubStarsIcon />
  </GitHubStarsParticles>
</GitHubStars>`,
    },
  },
});
