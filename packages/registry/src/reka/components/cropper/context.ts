import { createContext } from "reka-ui";

import type { UseCropperReturn } from "./useCropper";

export const [injectCropperContext, provideCropperContext] =
  createContext<UseCropperReturn>("Cropper");
