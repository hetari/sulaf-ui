import { createContext } from "reka-ui";

import type { StackRootContext } from "./types";

export const [useStackRootContext, provideStackRootContext] =
  createContext<StackRootContext>("Stack");
