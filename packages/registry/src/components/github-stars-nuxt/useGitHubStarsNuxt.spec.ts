import { afterEach, describe, expect, it, vi } from "vitest";
import { effectScope } from "vue";

import { useGitHubStars } from "./useGitHubStarsNuxt";

vi.mock("nuxt/app", () => ({
  useRuntimeConfig: () => ({ public: {} }),
}));

const apiUrl = "https://api.github.com/repos/a/b";
const key = "github-stargazers-cache:a/b";

describe("useGitHubStars", () => {
  afterEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  it("caches the count in localStorage as JSON, and then sends no request", async () => {
    const fetch = vi.fn(async () => Response.json({ stargazers_count: 42 }));
    vi.stubGlobal("fetch", fetch);
    const scope = effectScope();
    scope.run(() => useGitHubStars({ apiUrl }));
    await vi.waitFor(() =>
      expect(JSON.parse(localStorage.getItem(key)!)).toMatchObject({ count: 42 }),
    );

    scope.run(() => useGitHubStars({ apiUrl }));
    await Promise.resolve();
    expect(fetch).toHaveBeenCalledTimes(1);
    scope.stop();
  });
});
