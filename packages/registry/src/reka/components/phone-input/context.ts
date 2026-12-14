import { createContext } from "reka-ui";

import type { PhoneInputContext } from "./types";

export const [usePhoneInputContext, providePhoneInputContext] =
  createContext<PhoneInputContext>("PhoneInput");
