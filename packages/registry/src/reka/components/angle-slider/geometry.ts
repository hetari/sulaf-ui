/** Space around the track, so the thumbs stay inside the root. */
export const PADDING = 20;

const modulo = (value: number, by: number) => ((value % by) + by) % by;

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** Degrees from `startAngle` to `endAngle`, going clockwise. Equal angles make a full circle. */
export const getSweep = (startAngle: number, endAngle: number) =>
  modulo(endAngle - startAngle, 360) || 360;

/** Where `value` sits on the dial, from 0 at `startAngle` to 1 at `endAngle`. */
export function getPosition(value: number, min: number, max: number, inverted: boolean) {
  const position = max > min ? clamp((value - min) / (max - min), 0, 1) : 0;
  return inverted ? 1 - position : position;
}

/** A point on the track. `rtl` mirrors it from side to side. */
export function getPoint(size: number, angle: number, rtl: boolean) {
  const center = size + PADDING;
  const radians = (angle * Math.PI) / 180;
  return {
    x: center + (rtl ? -1 : 1) * size * Math.cos(radians),
    y: center + size * Math.sin(radians),
  };
}

/** SVG path of the arc from `from` to `to` degrees. */
export function getArcPath(size: number, from: number, to: number, rtl: boolean) {
  const span = to - from;
  if (span <= 0) return "";

  const at = (angle: number) => {
    const { x, y } = getPoint(size, angle, rtl);
    return `${x} ${y}`;
  };
  const arc = (angle: number, large: boolean) =>
    `A ${size} ${size} 0 ${large ? 1 : 0} ${rtl ? 0 : 1} ${at(angle)}`;

  // SVG draws nothing when an arc ends where it starts, so a full circle needs two arcs.
  if (span > 359.99) return `M ${at(from)} ${arc(from + 180, false)} ${arc(to, false)}`;
  return `M ${at(from)} ${arc(to, span > 180)}`;
}

/** The value under a pointer that is `x`, `y` pixels from the center of the dial. */
export function getValueAtPoint(
  x: number,
  y: number,
  options: {
    min: number;
    max: number;
    startAngle: number;
    endAngle: number;
    inverted: boolean;
    rtl: boolean;
  },
) {
  const { min, max, startAngle, endAngle, inverted, rtl } = options;
  const sweep = getSweep(startAngle, endAngle);
  let angle = modulo((Math.atan2(y, rtl ? -x : x) * 180) / Math.PI - startAngle, 360);
  // In the gap of a partial arc, take the nearer end.
  if (angle > sweep) angle = angle - sweep < (360 - sweep) / 2 ? sweep : 0;

  const position = angle / sweep;
  return min + (inverted ? 1 - position : position) * (max - min);
}

/** Decimal places of a number, also for exponent notation such as `1e-7`. */
const getDecimals = (value: number) => {
  const [significand = "", exponent = "0"] = String(value).split("e");
  return Math.max(0, (significand.split(".")[1]?.length ?? 0) - Number(exponent));
};

/** A step that can divide: zero, negative and non-finite steps become 1. */
export const getStep = (step: number) => (Number.isFinite(step) && step > 0 ? step : 1);

/** The closest step to `value`, counted from `min`. */
export function snapValue(value: number, min: number, max: number, rawStep: number) {
  const step = getStep(rawStep);
  const snapped = Math.round((value - min) / step) * step + min;
  const decimals = Math.max(getDecimals(step), getDecimals(min));
  return clamp(Number(snapped.toFixed(decimals)), min, max);
}

export function getClosestIndex(values: number[], value: number) {
  const distances = values.map((other) => Math.abs(other - value));
  return distances.indexOf(Math.min(...distances));
}
