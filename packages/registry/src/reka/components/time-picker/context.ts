import { createContext } from "reka-ui";

import type { TimePickerRootContext } from "./types";

export const [useTimePickerContext, provideTimePickerContext] =
  createContext<TimePickerRootContext>("TimePicker");
