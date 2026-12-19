import { createContext } from "reka-ui";

import type { useTimer } from "./useTimer";

export type TimerContext = ReturnType<typeof useTimer>;

export const [useTimerContext, provideTimerContext] = createContext<TimerContext>("Timer");
