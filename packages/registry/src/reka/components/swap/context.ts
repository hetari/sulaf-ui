import { createContext } from "reka-ui";

import type { SwapRootContext } from "./types";

export const [useSwapContext, provideSwapContext] = createContext<SwapRootContext>("Swap");
