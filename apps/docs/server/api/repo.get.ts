import { siteConfig } from "../../app/lib/siteConfig";

/**
 * The repository's star count. GitHub allows 60 requests an hour for each IP address, so the server
 * asks once an hour for all visitors. A failed request is not cached.
 */
export default defineCachedEventHandler(
  async () => {
    const { stargazers_count } = await $fetch<{ stargazers_count: number }>(
      `https://api.github.com/repos/${siteConfig.repo}`,
      { headers: { Accept: "application/vnd.github+json", "User-Agent": "sulaf-docs" } },
    );
    return { stargazers_count };
  },
  { name: "repo", maxAge: 60 * 60 },
);
