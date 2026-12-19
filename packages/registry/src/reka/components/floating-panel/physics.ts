/** Drag physics: release velocity, momentum, rubber band and spring. */

/** Deceleration per ms. A release at 1000 px/s carries 200 px. */
const RATE = 0.995;

/** How far momentum carries something that was released at `velocity` px/s. */
export const project = (velocity: number) => ((velocity / 1000) * -1) / Math.log(RATE);

/** Resistance past a limit: gives less the further it goes, and never reaches `dim`. */
export const rubber = (over: number, dim: number) =>
  Math.sign(over) * (1 - 1 / ((Math.abs(over) * 0.55) / dim + 1)) * dim;

/** Free between `min` and `max`, rubber banded past them. */
export function band(value: number, min: number, max: number, dim: number) {
  if (value < min) return min + rubber(value - min, dim);
  if (value > max) return max + rubber(value - max, dim);
  return value;
}

/** Critically damped spring that leaves at `velocity` px/s. Read it at any time in ms. */
export function spring(from: number, to: number, velocity: number) {
  const w = (2 * Math.PI) / 0.42;
  const x0 = from - to;
  const b = velocity + w * x0;
  return (ms: number) => {
    const t = ms / 1000;
    const decay = Math.exp(-w * t);
    const x = (x0 + b * t) * decay;
    const done = Math.abs(x) < 0.5 && Math.abs((velocity - w * b * t) * decay) < 5;
    return { value: done ? to : to + x, done };
  };
}

/**
 * Release velocity in px/s, from a least squares curve over the last 100 ms of pointer samples.
 * A pointer that rested for 40 ms has none.
 */
export function tracker() {
  const samples: [t: number, x: number, y: number][] = [];

  function fit(axis: 1 | 2) {
    const last = samples.at(-1)!;
    const points = samples.filter((point) => last[0] - point[0] <= 100);
    if (points.length < 2) return 0;
    const first = points[0]!;
    const line = () => ((last[axis] - first[axis]) / (last[0] - first[0])) * 1000;
    if (points.length === 2 || first[0] - last[0] > -8) return line();

    let [s1, s2, s3, s4, y0, y1, y2] = [0, 0, 0, 0, 0, 0, 0];
    for (const point of points) {
      const t = point[0] - last[0];
      const x = point[axis];
      s1 += t;
      s2 += t * t;
      s3 += t ** 3;
      s4 += t ** 4;
      y0 += x;
      y1 += x * t;
      y2 += x * t * t;
    }
    const det = (...[a, b, c, d, e, f, g, h, i]: number[]) =>
      a! * (e! * i! - f! * h!) - b! * (d! * i! - f! * g!) + c! * (d! * h! - e! * g!);
    const n = points.length;
    const d = det(n, s1, s2, s1, s2, s3, s2, s3, s4);
    // Cramer's rule for b in x = a + bt + ct².
    return Math.abs(d) < 1e-9 ? line() : (det(n, y0, s2, s1, y1, s3, s2, y2, s4) / d) * 1000;
  }

  return {
    add(t: number, x: number, y: number) {
      const previous = samples.at(-1);
      if (previous && previous[1] === x && previous[2] === y) return;
      if (previous && t <= previous[0]) samples.pop();
      samples.push([t, x, y]);
      while (samples.length > 2 && t - samples[0]![0] > 200) samples.shift();
    },
    velocity(now: number): [number, number] {
      if (samples.length < 2 || now - samples.at(-1)![0] > 40) return [0, 0];
      const limit = (v: number) => Math.min(Math.max(v, -12000), 12000);
      return [limit(fit(1)), limit(fit(2))];
    },
  };
}
