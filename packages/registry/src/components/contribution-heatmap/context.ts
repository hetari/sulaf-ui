import { createContext } from "reka-ui";

import type { HeatmapDataRootContext } from "./types";

export const [injectHeatmapContext, provideHeatmapContext] =
  createContext<HeatmapDataRootContext>("Heatmap");
