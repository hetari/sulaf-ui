import { type MaybeRefOrGetter, computed, toValue } from "vue";

import { useGithub } from "../../../shared/hooks/use-github";
import { createHeatmapCells } from "./utils";

interface UseHeatmapOptions {
  githubUsername: MaybeRefOrGetter<string | undefined>;
  data: MaybeRefOrGetter<Record<string, number>>;
  startDate: MaybeRefOrGetter<Date | undefined>;
  endDate: MaybeRefOrGetter<Date | undefined>;
  thresholds: MaybeRefOrGetter<number[]>;
}

/** Cells and totals of a heatmap, from local data or from GitHub. */
export function useHeatmap(options: UseHeatmapOptions) {
  const username = computed(() => toValue(options.githubUsername));
  const github = useGithub({ username });

  const cells = computed(() => {
    const today = new Date();
    const year = today.getFullYear();
    // GitHub data covers the last 12 months. Local data shows the current year.
    const startDate = username.value
      ? new Date(year - 1, today.getMonth(), today.getDate())
      : new Date(year, 0, 1);
    const endDate = username.value ? today : new Date(year, 11, 31);

    return createHeatmapCells({
      startDate: toValue(options.startDate) ?? startDate,
      endDate: toValue(options.endDate) ?? endDate,
      data: username.value ? github.contributionData.value : toValue(options.data),
      thresholds: toValue(options.thresholds),
    });
  });

  return {
    cells,
    totalContributions: computed(() =>
      cells.value.reduce((total, cell) => total + cell.contributions, 0),
    ),
    isLoading: computed(() => Boolean(username.value) && github.isLoadingContributions.value),
    isError: computed(() => Boolean(username.value) && github.isContributionsError.value),
    profile: github.profile,
  };
}
