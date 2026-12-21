<script setup lang="ts">
import { useGithub } from "@sulaf/registry/shared/hooks/use-github/useGithub";
import { refDebounced } from "@vueuse/core";
import { toRef } from "vue";

interface DemoProps {
  username?: string;
  /** `last`, `all`, or a year such as `2025`. */
  year?: string;
  /** `owner/name` */
  repo?: string;
  /** Your own contributions URL, with `{username}` and `{year}`. */
  contributionsEndpoint?: string;
  /** Your own repository URL, with `{repo}`. */
  repoEndpoint?: string;
}

const props = withDefaults(defineProps<DemoProps>(), {
  username: "hetari",
  year: "last",
  repo: "hetari/sulaf-ui",
  contributionsEndpoint: undefined,
  repoEndpoint: undefined,
});

// Wait for typing to stop. Without a token, GitHub allows 60 requests an hour.
const username = refDebounced(
  toRef(() => props.username),
  500,
);
const year = refDebounced(
  toRef(() => props.year),
  500,
);
const slug = refDebounced(
  toRef(() => props.repo),
  500,
);
const contributionsEndpoint = refDebounced(
  toRef(() => props.contributionsEndpoint),
  500,
);
const repoEndpoint = refDebounced(
  toRef(() => props.repoEndpoint),
  500,
);

const {
  profile,
  totalContributions,
  repo,
  stars,
  isLoadingContributions,
  isProfileError,
  isContributionsError,
  isRepoError,
} = useGithub({ username, repo: slug, year, contributionsEndpoint, repoEndpoint });
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-muted/40 p-4">
    <p v-if="!username?.trim()" class="text-sm text-muted-foreground">Enter a username.</p>

    <p v-else-if="isProfileError" role="alert" class="text-sm text-destructive">
      Could not load {{ username }}. Check the name, or try again later.
    </p>

    <!-- The skeleton has the shape of the profile, so nothing below it moves. -->
    <div v-else-if="!profile" aria-busy="true" class="flex flex-col gap-4">
      <div class="flex items-center gap-4">
        <Skeleton class="size-16 rounded-full motion-reduce:animate-none" />
        <div class="flex flex-col gap-2">
          <Skeleton class="h-4 w-32 motion-reduce:animate-none" />
          <Skeleton class="h-4 w-20 motion-reduce:animate-none" />
        </div>
      </div>

      <Skeleton class="h-5 w-3/4 motion-reduce:animate-none" />
      <Separator />

      <dl class="grid grid-cols-3 gap-2 text-sm">
        <div v-for="label in ['Followers', 'Repos', 'Contributions']" :key="label">
          <dt class="text-muted-foreground">{{ label }}</dt>
          <dd><Skeleton class="h-5 w-12 motion-reduce:animate-none" /></dd>
        </div>
      </dl>
    </div>

    <div v-else class="flex flex-col gap-4">
      <div class="flex items-center gap-4">
        <img :src="profile.avatar_url" alt="" class="size-16 rounded-full" />
        <div>
          <a
            :href="profile.html_url"
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium hover:underline"
          >
            {{ profile.name || profile.login }}
          </a>
          <p class="text-sm text-muted-foreground">@{{ profile.login }}</p>
        </div>
      </div>

      <p v-if="profile.bio" class="text-sm">{{ profile.bio }}</p>
      <Separator />

      <dl class="grid grid-cols-3 gap-2 text-sm">
        <div>
          <dt class="text-muted-foreground">Followers</dt>
          <dd class="font-medium tabular-nums">{{ profile.followers }}</dd>
        </div>
        <div>
          <dt class="text-muted-foreground">Repos</dt>
          <dd class="font-medium tabular-nums">{{ profile.public_repos }}</dd>
        </div>
        <div>
          <dt class="text-muted-foreground">Contributions</dt>
          <dd class="font-medium tabular-nums">
            <span v-if="isContributionsError">Not available</span>
            <Skeleton
              v-else-if="isLoadingContributions"
              class="h-5 w-12 motion-reduce:animate-none"
            />
            <span v-else>{{ totalContributions }}</span>
          </dd>
        </div>
      </dl>
    </div>

    <Separator />

    <p v-if="!slug?.trim()" class="text-sm text-muted-foreground">Enter a repository.</p>

    <p v-else-if="isRepoError" role="alert" class="text-sm text-destructive">
      Could not load {{ slug }}. Check the name, or try again later.
    </p>

    <div v-else-if="!repo" aria-busy="true" class="flex flex-col gap-2">
      <Skeleton class="h-5 w-32 motion-reduce:animate-none" />
      <Skeleton class="h-5 w-full motion-reduce:animate-none" />
      <Skeleton class="h-5 w-28 motion-reduce:animate-none" />
    </div>

    <div v-else class="flex flex-col gap-2 text-sm">
      <a
        :href="repo.html_url"
        target="_blank"
        rel="noopener noreferrer"
        class="font-medium hover:underline"
      >
        {{ repo.full_name }}
      </a>
      <p v-if="repo.description">{{ repo.description }}</p>
      <p class="text-muted-foreground tabular-nums">
        {{ stars }} stars, {{ repo.forks_count }} forks
      </p>
    </div>
  </div>
</template>
