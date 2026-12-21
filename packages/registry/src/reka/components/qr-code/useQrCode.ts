import QRCode from "qrcode";
import { type MaybeRefOrGetter, computed, toValue } from "vue";

import type { QrCodeLevel, QrCodeShape } from "./types";

/** Number of groups the modules are split into, from the center out. */
const RINGS = 10;
/** Width of a corner square in modules. */
const EYE = 7;
const MAX_LOGO = 0.3;

export type QrCodeMatrix = {
  size: number;
  get: (row: number, column: number) => unknown;
};

/** SVG path of one module. `isDark` lets `rounded` join neighbors. */
function modulePath(
  shape: QrCodeShape,
  x: number,
  y: number,
  isDark: (x: number, y: number) => boolean,
) {
  if (shape === "square") return `M${x} ${y}h1v1h-1z`;
  if (shape === "diamond") return `M${x + 0.5} ${y - 0.02}l.52 .52l-.52 .52l-.52-.52z`;
  if (shape === "dots") {
    return `M${x + 0.08} ${y + 0.5}a.42 .42 0 1 0 .84 0a.42 .42 0 1 0-.84 0z`;
  }

  // A corner is round only when both of its sides are free.
  const top = isDark(x, y - 1);
  const right = isDark(x + 1, y);
  const bottom = isDark(x, y + 1);
  const left = isDark(x - 1, y);
  const corner = (round: boolean, dx: number, dy: number, cx: number, cy: number) =>
    round ? `a.5 .5 0 0 1 ${dx} ${dy}` : `l${cx} ${cy}l${dx - cx} ${dy - cy}`;

  return [
    `M${x} ${y + 0.5}`,
    corner(!top && !left, 0.5, -0.5, 0, -0.5),
    corner(!top && !right, 0.5, 0.5, 0.5, 0),
    corner(!bottom && !right, -0.5, 0.5, 0, 0.5),
    corner(!bottom && !left, -0.5, -0.5, -0.5, 0),
    "z",
  ].join("");
}

function roundedRect(x: number, y: number, width: number, radius: number) {
  const side = width - radius * 2;
  const arc = (dx: number, dy: number) => `a${radius} ${radius} 0 0 1 ${dx} ${dy}`;
  return [
    `M${x + radius} ${y}h${side}`,
    arc(radius, radius),
    `v${side}`,
    arc(-radius, radius),
    `h${-side}`,
    arc(-radius, -radius),
    `v${-side}`,
    arc(radius, -radius),
    "z",
  ].join("");
}

/** The three corner squares, each as a frame (filled with `evenodd`) and a center. */
export function buildEyes(count: number, shape: QrCodeShape) {
  const [outer, inner, center] = shape === "square" ? [0, 0, 0] : [2, 1.2, 0.9];
  return [
    [0, 0],
    [count - EYE, 0],
    [0, count - EYE],
  ].map(([x, y]) => ({
    frame: roundedRect(x!, y!, EYE, outer!) + roundedRect(x! + 1, y! + 1, EYE - 2, inner!),
    center: roundedRect(x! + 2, y! + 2, EYE - 4, center!),
  }));
}

/** The cleared center square, in modules. */
export function logoArea(count: number, logoSize: number) {
  let width = Math.ceil(count * Math.min(Math.max(logoSize, 0), MAX_LOGO));
  // Same parity as the code, so the square sits on the module grid.
  if (width && (count - width) % 2) width += 1;
  return { start: (count - width) / 2, width };
}

/** One path per ring around the center, so a few elements animate, not thousands. */
export function buildRings(matrix: QrCodeMatrix, shape: QrCodeShape, logoSize: number) {
  const count = matrix.size;
  const logo = logoArea(count, logoSize);
  const inEye = (x: number, y: number) =>
    (x < EYE && y < EYE) || (x >= count - EYE && y < EYE) || (x < EYE && y >= count - EYE);
  const inLogo = (x: number, y: number) =>
    x >= logo.start &&
    x < logo.start + logo.width &&
    y >= logo.start &&
    y < logo.start + logo.width;
  const isDark = (x: number, y: number) =>
    x >= 0 &&
    y >= 0 &&
    x < count &&
    y < count &&
    !inEye(x, y) &&
    !inLogo(x, y) &&
    Boolean(matrix.get(y, x));

  const rings = Array.from({ length: RINGS }, () => "");
  const farthest = Math.hypot(count / 2, count / 2);

  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      if (!isDark(x, y)) continue;
      const distance = Math.hypot(x + 0.5 - count / 2, y + 0.5 - count / 2);
      const ring = Math.min(RINGS - 1, Math.floor((distance / farthest) * RINGS));
      rings[ring] += modulePath(shape, x, y, isDark);
    }
  }

  return rings;
}

export function useQrCode(
  options: MaybeRefOrGetter<{
    value: string;
    shape: QrCodeShape;
    level?: QrCodeLevel;
    logoSize: number;
  }>,
) {
  // Synchronous, so the server renders the code too.
  const encoded = computed(() => {
    const { value, level, logoSize } = toValue(options);
    if (!value) return {};
    try {
      const errorCorrectionLevel = level ?? (logoSize > 0 ? "H" : "M");
      return { matrix: QRCode.create(value, { errorCorrectionLevel }).modules };
    } catch (error) {
      return { error: error as Error };
    }
  });

  const count = computed(() => encoded.value.matrix?.size ?? 0);
  const rings = computed(() => {
    const { matrix } = encoded.value;
    const { shape, logoSize } = toValue(options);
    return matrix ? buildRings(matrix, shape, logoSize) : [];
  });
  const eyes = computed(() => (count.value ? buildEyes(count.value, toValue(options).shape) : []));
  const logo = computed(() => logoArea(count.value, toValue(options).logoSize));
  const error = computed(() => encoded.value.error);

  return { count, rings, eyes, logo, error };
}
