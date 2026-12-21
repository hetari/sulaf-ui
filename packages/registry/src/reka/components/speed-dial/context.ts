import { createContext } from "reka-ui";

import type { SpeedDialItemContext, SpeedDialRootContext } from "./types";

export const [useSpeedDialRootContext, provideSpeedDialRootContext] =
  createContext<SpeedDialRootContext>("SpeedDial");

export const [useSpeedDialItemContext, provideSpeedDialItemContext] =
  createContext<SpeedDialItemContext>("SpeedDialItem");
