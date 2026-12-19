import { useGithub } from "@sulaf/registry/shared/hooks/use-github";
import { createSharedComposable } from "@vueuse/core";

import { siteConfig } from "~/lib/siteConfig";

/** This repository's stars. Every caller shares one request, to the cached `/api/repo`. */
export const useRepoStars = createSharedComposable(() => {
  const { stars, isRepoError } = useGithub({ repo: siteConfig.repo, repoEndpoint: "/api/repo" });
  return { stars, isRepoError };
});
