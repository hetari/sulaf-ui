---
title: Use GitHub
description: Get a GitHub user's profile, contribution counts and repositories as reactive state, with loading and error flags.
new: true
links:
  VueUse:
    useFetch: https://vueuse.org/core/useFetch/
    refDebounced: https://vueuse.org/shared/refDebounced/
  shadcn-vue:
    Card: https://www.shadcn-vue.com/docs/components/card
    Skeleton: https://www.shadcn-vue.com/docs/components/skeleton
    Separator: https://www.shadcn-vue.com/docs/components/separator
  GitHub:
    REST users: https://docs.github.com/en/rest/users/users
    REST repositories: https://docs.github.com/en/rest/repos/repos
    Contributions API: https://github.com/grubersjoe/github-contributions-api
item: use-github
---

::component-preview
---

name: use-github/basic
align: center
customize: true
---

::

`useGithub` gets a GitHub user's profile and contribution counts, and a repository with its star count. Give it a `username`, a `repo`, or both. It sends requests only for the inputs you give, and gets the data again when they change.

## Installation

::install-tabs{item="use-github"}
The CLI writes the files to `use-github/` in your composables directory (default `@/composables`). If you copy the files by hand, use the same folder.
::

## API

```ts
useGithub(options);
```

| Option                  | Type                                              | Default  | Description                                                             |
| :---------------------- | :------------------------------------------------ | :------- | :---------------------------------------------------------------------- |
| `username`              | `MaybeRefOrGetter<string \| undefined>`           | —        | GitHub username. An empty value sends no user requests.                 |
| `repo`                  | `MaybeRefOrGetter<string \| undefined>`           | —        | `owner/name`. An empty value sends no repository request.               |
| `year`                  | `MaybeRefOrGetter<string \| number \| undefined>` | `"last"` | `"last"` (the last 12 months), `"all"`, or a year.                      |
| `contributionsEndpoint` | `MaybeRefOrGetter<string \| undefined>`           | —        | Your contributions URL. The composable fills `{username}` and `{year}`. |
| `repoEndpoint`          | `MaybeRefOrGetter<string \| undefined>`           | —        | Your URL for the repository. The composable fills `{repo}`.             |

#### Returns

| Name                     | Type                                  | Description                                               |
| :----------------------- | :------------------------------------ | :-------------------------------------------------------- |
| `profile`                | `Ref<GitHubProfile \| null>`          | The profile. `null` until it loads.                       |
| `contributionData`       | `ComputedRef<Record<string, number>>` | Contribution count for each date (`YYYY-MM-DD`).          |
| `totalContributions`     | `ComputedRef<number>`                 | Total for the selected `year`. `0` until the counts load. |
| `repo`                   | `Ref<GitHubRepo \| null>`             | The repository. `null` until it loads.                    |
| `stars`                  | `ComputedRef<number \| null>`         | The star count. `null` until it loads.                    |
| `isLoadingProfile`       | `ComputedRef<boolean>`                | `true` during the profile request.                        |
| `isLoadingContributions` | `ComputedRef<boolean>`                | `true` during the contributions request.                  |
| `isLoadingRepo`          | `ComputedRef<boolean>`                | `true` during the repository request.                     |
| `isProfileError`         | `ComputedRef<boolean>`                | `true` if the profile request failed.                     |
| `isContributionsError`   | `ComputedRef<boolean>`                | `true` if the contributions request failed.               |
| `isRepoError`            | `ComputedRef<boolean>`                | `true` if the repository request failed or timed out.     |

- The requests start in the browser only. On the server, the data is empty and the flags are `false`.
- The profile and the repository come from the GitHub REST API. Without a token, GitHub allows 60 requests an hour for each IP address. If users type a name, debounce it with `refDebounced`.
- The repository request stops after 3 seconds.
- The counts come from [github-contributions-api](https://github.com/grubersjoe/github-contributions-api), a free service that is not part of GitHub. Set `contributionsEndpoint` to use your own server.
- A custom contributions endpoint returns JSON with the shape of `GitHubContributionsResponse`.

#### Exported types

| Name                          | Shape                                                                | Description                                     |
| :---------------------------- | :------------------------------------------------------------------- | :---------------------------------------------- |
| `GitHubProfile`               | `{ login, name, avatar_url, bio, followers, … }`                     | The GitHub user object, with the common fields. |
| `GitHubRepo`                  | `{ full_name, description, stargazers_count, … }`                    | The GitHub repository, with the common fields.  |
| `GitHubContributionDay`       | `{ date, count?, contributionCount?, level?, … }`                    | One day of contributions.                       |
| `GitHubContributionsResponse` | `{ contributions, total?, totalContributions? }`                     | `contributions` is a list of days or of weeks.  |
| `UseGithubOptions`            | `{ username?, repo?, year?, contributionsEndpoint?, repoEndpoint? }` | The argument.                                   |

### Package exports

Import the composable by name. Nuxt does not auto-import this file, because it is in a subfolder.

```typescript
import type {
  GitHubContributionDay,
  GitHubContributionsResponse,
  GitHubProfile,
  GitHubRepo,
  UseGithubOptions,
} from "@/composables/use-github";
import { useGithub } from "@/composables/use-github/useGithub";
```
