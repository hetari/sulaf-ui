import { flushPromises } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { effectScope, ref } from "vue";

import { useGitHubStars } from "./useGitHubStarsNuxt";

const data = ref<{ stars: number | null }>({ stars: null });

vi.mock("nuxt/app", () => ({
  useAsyncData: () => ({ data }),
  useRuntimeConfig: () => ({ public: {} }),
}));

describe("useGitHubStars", () => {
  it("caches the count in localStorage as JSON", async () => {
    const scope = effectScope();
    scope.run(() => useGitHubStars({ apiUrl: "https://api.github.com/repos/a/b" }));
    data.value = { stars: 42 };
    await flushPromises();
    expect(JSON.parse(localStorage.getItem("github-stargazers-cache:a/b")!)).toMatchObject({
      count: 42,
    });
    scope.stop();
  });
});
