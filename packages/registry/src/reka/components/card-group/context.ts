import { createContext } from "reka-ui";

import type { CardGroupContext } from "./types";

export const [useCardGroupContext, provideCardGroupContext] =
  createContext<CardGroupContext>("CardGroup");
