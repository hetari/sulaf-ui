import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { type EffectScope, effectScope, ref } from "vue";

import { useGithub } from "./useGithub";

/** Answers both APIs. The profile of `missing` is a 404. */
function stubFetch(contributions: unknown = { total: { lastYear: 0 }, contributions: [] }) {
  const fetch = vi.fn(async (url: string) => {
    if (!url.startsWith("https://api.github.com/")) return Response.json(contributions);
    const login = url.split("/").pop();
    return Response.json({ login }, { status: login === "missing" ? 404 : 200 });
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

let scope: EffectScope;
const run = (options: Parameters<typeof useGithub>[0]) => scope.run(() => useGithub(options))!;

describe("useGithub", () => {
  beforeEach(() => {
    scope = effectScope();
  });
  afterEach(() => {
    scope.stop();
    vi.unstubAllGlobals();
  });

  it("gets the profile and the last year of contributions", async () => {
    const fetch = stubFetch({
      total: { lastYear: 12 },
      contributions: [{ date: "2026-09-06", count: 12 }],
    });
    const { profile, contributionData, totalContributions } = run({ username: "hetari" });

    await vi.waitFor(() => expect(totalContributions.value).toBe(12));
    await vi.waitFor(() => expect(profile.value?.login).toBe("hetari"));
    expect(contributionData.value).toEqual({ "2026-09-06": 12 });
    expect(fetch.mock.calls.map(([url]) => url)).toContain(
      "https://github-contributions-api.jogruber.de/v4/hetari?y=last",
    );
  });

  it("adds up all years, and reads weeks", async () => {
    stubFetch({
      total: { "2025": 5, "2026": 10, lastYear: 10 },
      contributions: [[{ date: "2025-01-01", contributionCount: 5 }]],
    });
    const { totalContributions, contributionData } = run({ username: "hetari", year: "all" });

    await vi.waitFor(() => expect(totalContributions.value).toBe(15));
    expect(contributionData.value).toEqual({ "2025-01-01": 5 });
  });

  it("drops the old user when the next one fails or the name is empty", async () => {
    stubFetch();
    const username = ref("hetari");
    const { profile, isProfileError } = run({ username });
    await vi.waitFor(() => expect(profile.value?.login).toBe("hetari"));

    username.value = "missing";
    await vi.waitFor(() => expect(isProfileError.value).toBe(true));
    expect(profile.value).toBeNull();

    username.value = " ";
    await vi.waitFor(() => expect(isProfileError.value).toBe(false));
    expect(profile.value).toBeNull();
  });

  it("encodes the username in a custom endpoint", async () => {
    const fetch = stubFetch();
    run({
      username: "a/b",
      contributionsEndpoint: "https://example.com/{username}?year={year}",
      year: 2025,
    });

    await vi.waitFor(() =>
      expect(fetch.mock.calls.map(([url]) => url)).toContain("https://example.com/a%2Fb?year=2025"),
    );
  });

  it("gets the stars, and drops them when the next repository fails", async () => {
    const fetch = vi.fn(async (url: string) =>
      Response.json({ stargazers_count: 7 }, { status: url.endsWith("missing") ? 404 : 200 }),
    );
    vi.stubGlobal("fetch", fetch);
    const repo = ref("a/b");
    const { stars, isRepoError } = run({ repo });

    await vi.waitFor(() => expect(stars.value).toBe(7));
    expect(fetch.mock.calls.map(([url]) => url)).toEqual(["https://api.github.com/repos/a/b"]);

    repo.value = "a/missing";
    await vi.waitFor(() => expect(isRepoError.value).toBe(true));
    expect(stars.value).toBeNull();
  });

  it("retries a network error and a server error", async () => {
    const fetch = vi
      .fn()
      .mockRejectedValueOnce(new TypeError("offline"))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValue(Response.json({ stargazers_count: 7 }));
    vi.stubGlobal("fetch", fetch);
    const { stars, isRepoError } = run({ repo: "a/b" });

    await vi.waitFor(() => expect(stars.value).toBe(7), { timeout: 3000 });
    expect(isRepoError.value).toBe(false);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it("sends no request for empty names", async () => {
    const fetch = stubFetch();
    const { isLoadingProfile, isLoadingRepo } = run({ username: " ", repo: " " });

    await Promise.resolve();
    expect(isLoadingProfile.value).toBe(false);
    expect(isLoadingRepo.value).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  });
});
