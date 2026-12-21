export type AsciiFrame = {
  /** Size of the surface, in pixels. */
  width: number;
  height: number;
  /** Seconds since the start. */
  time: number;
  /** Puts the form near the left edge, for right-to-left text. */
  mirrored: boolean;
  /** Pointer position in pixels, or `null`. */
  pointer: { x: number; y: number } | null;
};

const fract = (value: number) => value - Math.floor(value);
const hash = (x: number, y: number) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453);

/** Smooth value noise from 0 to 1. */
function noise(x: number, y: number) {
  const column = Math.floor(x);
  const row = Math.floor(y);
  const u = fract(x) ** 2 * (3 - 2 * fract(x));
  const v = fract(y) ** 2 * (3 - 2 * fract(y));
  const top = hash(column, row) * (1 - u) + hash(column + 1, row) * u;
  const bottom = hash(column, row + 1) * (1 - u) + hash(column + 1, row + 1) * u;
  return top * (1 - v) + bottom * v;
}

/** A turning ball with a gyroid lattice. `x` and `y` run from -1 to 1 across it. */
function lattice(x: number, y: number, time: number) {
  const inside = 1 - x * x - y * y;
  if (inside <= 0) return 0;

  const depth = Math.sqrt(inside);
  const cos = Math.cos(time * 0.25);
  const sin = Math.sin(time * 0.25);

  // Walk from the front of the ball to the back, and stop at the first strut.
  for (let z = depth; z >= -depth; z -= 0.12) {
    const px = (x * cos - z * sin) * 3.4;
    const py = y * 3.4;
    const pz = (x * sin + z * cos) * 3.4;
    const gyroid =
      Math.sin(px) * Math.cos(pz) + Math.sin(py) * Math.cos(px) + Math.sin(pz) * Math.cos(py);
    if (Math.abs(gyroid) < 0.35) return 0.35 + 0.65 * ((z + 1) / 2);
  }
  return 0;
}

/** How bright the cell at `x`, `y` (pixels) is, from 0 to 1. */
export function asciiLevel(x: number, y: number, frame: AsciiFrame) {
  const { width, height, time, mirrored, pointer } = frame;
  const radius = height * 0.9;
  const centerX = width * (mirrored ? 0.18 : 0.82);

  const drift = noise(x / 60 + time * 0.15, y / 24 - time * 0.3);
  let level = Math.max(0, drift - 0.55) * 0.9;

  level += lattice((x - centerX) / radius, (y - height / 2) / radius, time);

  // A scan line that sweeps down.
  const scan = y / height - (fract(time * 0.12) * 2 - 0.5);
  level += 0.15 * Math.exp(-scan * scan * 30);

  if (pointer) {
    level += 0.6 * Math.exp(-((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / 1600);
  }

  return Math.min(1, level);
}
