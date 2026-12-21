import { createContext } from "reka-ui";
import type { ShallowRef } from "vue";

import type { QrCodeProps } from "./types";
import type { useQrCode } from "./useQrCode";

export type QrCodeContext = ReturnType<typeof useQrCode> & {
  /** The props of `QrCode`, with their defaults. */
  root: QrCodeProps & Required<Pick<QrCodeProps, "size" | "margin">>;
  /** Set by `QrCodeSvg`, read by `QrCodeDownload`. */
  svg: ShallowRef<SVGSVGElement | null>;
};

export const [injectQrCodeContext, provideQrCodeContext] = createContext<QrCodeContext>("QrCode");
