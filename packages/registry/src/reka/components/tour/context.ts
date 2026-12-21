import { createContext } from "reka-ui";

import type { TourContext, TourStepContext } from "./types";

export const [useTourContext, provideTourContext] = createContext<TourContext>("Tour");

export const [useTourStepContext, provideTourStepContext] =
  createContext<TourStepContext>("TourStep");
