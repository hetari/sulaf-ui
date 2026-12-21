<script setup lang="ts">
import {
  useEventListener,
  usePreferredReducedMotion,
  useRafFn,
  useResizeObserver,
} from "@vueuse/core";

/** The drag of the cloth under a moving mouse. */
type Drag = {
  /** How far around the pointer the dots are held, in pixels. */
  reach: number;
  /** The furthest a held dot moves, in pixels. */
  pull: number;
  /** Stiffness of the spring. Higher follows faster. */
  omega: number;
  /** Damping. 1 does not overshoot. */
  zeta: number;
};

/** The ring that a click sends through the cloth. Holding the button first makes it bigger. */
type Wave = {
  /** How fast the ring grows, in pixels a second. */
  speed: number;
  /** Width of the ring, in pixels. */
  width: number;
  /** The furthest the ring pushes a dot, in pixels. */
  height: number;
  /** Seconds until the ring is gone. */
  duration: number;
  /** Rings that can run at once, up to 8. */
  max: number;
  /**
   * After a full hold, how many times bigger the drag under the pointer gets, and how much
   * wider, taller and further the ring goes, at the same speed. 1 turns it off.
   */
  boost: number;
  /** Seconds of holding until the ring is at its biggest. */
  hold: number;
  /** CSS variable that colors the crest. An empty string turns the color off. */
  tint: string;
};

const DRAG: Drag = { reach: 56, pull: 22, omega: 7, zeta: 0.75 };
const WAVE: Wave = {
  speed: 520,
  width: 90,
  height: 9,
  duration: 1.4,
  max: 4,
  boost: 2.6,
  hold: 1,
  tint: "--brand",
};

/*
 * The GPU places every dot, so a frame costs the page a few numbers, however many dots there are.
 */
const VERTEX = `
attribute vec2 a_dot;
uniform vec2 u_size, u_target, u_drag;
uniform mediump float u_point;
uniform float u_reach, u_press, u_speed, u_width, u_height, u_duration;
uniform vec4 u_waves[8];
varying float v_weight, v_glow, v_size;

void main() {
  vec2 away = a_dot - u_target;
  float near = max(0.0, 1.0 - dot(away, away) / (u_reach * u_reach));
  v_weight = near * near;
  // A held button presses into the cloth, and the dots around it gather in.
  vec2 place = a_dot + u_drag * v_weight - away * 0.45 * u_press * v_weight;
  v_glow = 0.0;
  v_size = 1.0;
  for (int i = 0; i < 8; i++) {
    float age = u_waves[i].z;
    if (age < 0.0) continue;
    vec2 out_ = a_dot - u_waves[i].xy;
    float distance_ = max(length(out_), 1.0);
    float from = distance_ - u_speed * age;
    float width = u_width * u_waves[i].w;
    if (abs(from) >= width * 0.5) continue;
    // A bigger ring lives longer, so its circle grows wider.
    float fade = 1.0 - age / (u_duration * u_waves[i].w);
    if (fade <= 0.0) continue;
    float crest = cos(3.14159265 * from / width);
    float swell = crest * crest * fade * fade;
    place += out_ / distance_ * u_height * u_waves[i].w * swell;
    v_glow = max(v_glow, swell);
    // The dots on the crest of a big ring grow too.
    v_size = max(v_size, 1.0 + 0.5 * (u_waves[i].w - 1.0) * swell);
  }
  gl_Position = vec4(place / u_size * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
  gl_PointSize = u_point * v_size;
}`;

const FRAGMENT = `
precision mediump float;
uniform vec4 u_color, u_tint;
uniform float u_point, u_radius;
varying float v_weight, v_glow, v_size;

void main() {
  float cover = clamp(u_radius * v_size + 0.5 - length(gl_PointCoord - 0.5) * u_point * v_size, 0.0, 1.0);
  // The part that is held reads a little darker.
  float alpha = u_color.a * (1.0 + v_weight * (1.0 - u_color.a));
  vec4 base = vec4(u_color.rgb * alpha, alpha);
  float crest = u_tint.a * v_glow * 0.75;
  gl_FragColor = (vec4(u_tint.rgb * crest, crest) + base * (1.0 - crest)) * cover;
}`;

/*
 * The hero dots of `design/DESIGN.md`, woven loosely: under a moving mouse the cloth is dragged
 * along on a spring, and a click or tap sends a wave through it, a bigger one the longer
 * it is held. The loop only runs while it moves.
 * Until it is drawn (on the server, or without a canvas), the CSS dots stand in.
 */
const props = defineProps<{
  /** Changes to the drag. What you leave out keeps its default. */
  drag?: Partial<Drag>;
  /** Changes to the click wave. What you leave out keeps its default. */
  wave?: Partial<Wave>;
}>();

const drag = computed(() => ({ ...DRAG, ...props.drag }));
const wave = computed(() => ({ ...WAVE, ...props.wave }));

const CELL = 5;
const DOT = 1.15;
const RINGS = 8;

const root = useTemplateRef<HTMLDivElement>("root");
const canvas = useTemplateRef<HTMLCanvasElement>("canvas");
const ready = shallowRef(false);
const reducedMotion = usePreferredReducedMotion();
const colorMode = useColorMode();

type Cloth = {
  gl: WebGLRenderingContext;
  uniform: (name: string) => WebGLUniformLocation | null;
  dots: number;
};

let cloth: Cloth | undefined;
let size = { width: 0, height: 0 };
const target = { x: 0, y: 0 };
const trail = { x: 0, y: 0, vx: 0, vy: 0 };
let waves: { x: number; y: number; age: number; scale: number }[] = [];
const rings = new Float32Array(RINGS * 4);

/** How far the current hold has come, from 0 to 1, eased so that a release does not snap. */
let press = 0;
/** How many times bigger the drag is right now. */
const grown = () => 1 + (wave.value.boost - 1) * press;

/** The program and its buffer, or nothing where there is no WebGL. */
function setup(element: HTMLCanvasElement): Cloth | undefined {
  const gl = element.getContext("webgl", { antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const place = gl.getAttribLocation(program, "a_dot");
  gl.enableVertexAttribArray(place);
  gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const names = new Map<string, WebGLUniformLocation | null>();
  const uniform = (name: string) => {
    if (!names.has(name)) names.set(name, gl.getUniformLocation(program, name));
    return names.get(name)!;
  };
  return { gl, uniform, dots: 0 };
}

/** Any CSS color as the four numbers a shader takes. */
function rgba(color: string): [number, number, number, number] {
  const paint = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  paint.fillStyle = "transparent";
  paint.fillStyle = color;
  paint.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = paint.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255, a / 255];
}

function weave() {
  const element = canvas.value;
  const box = root.value;
  if (!element || !box || !box.clientWidth) return;
  cloth ??= setup(element);
  if (!cloth) return;
  const { gl, uniform } = cloth;
  const ratio = window.devicePixelRatio || 1;
  size = { width: box.clientWidth, height: box.clientHeight };
  element.width = Math.round(size.width * ratio);
  element.height = Math.round(size.height * ratio);
  gl.viewport(0, 0, element.width, element.height);

  const grid: number[] = [];
  for (let y = CELL / 2; y < size.height; y += CELL) {
    for (let x = CELL / 2; x < size.width; x += CELL) grid.push(x, y);
  }
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grid), gl.STATIC_DRAW);
  cloth.dots = grid.length / 2;

  const style = getComputedStyle(box);
  const { tint } = wave.value;
  gl.uniform4f(uniform("u_color"), ...rgba(style.getPropertyValue("--dot").trim()));
  gl.uniform4f(uniform("u_tint"), ...rgba(tint ? style.getPropertyValue(tint).trim() : ""));
  gl.uniform2f(uniform("u_size"), size.width, size.height);
  gl.uniform1f(uniform("u_radius"), DOT * ratio);
  gl.uniform1f(uniform("u_point"), Math.ceil(DOT * ratio * 2) + 2);

  draw(0, 0);
  ready.value = true;
}

/** One frame: the drag under the pointer and every ring. */
function draw(dragX: number, dragY: number) {
  if (!cloth) return;
  const { gl, uniform, dots } = cloth;
  const { speed, width, height, duration } = wave.value;
  // A negative age marks an empty place.
  rings.fill(-1);
  waves.forEach(({ x, y, age, scale }, index) => rings.set([x, y, age, scale], index * 4));

  gl.uniform2f(uniform("u_target"), target.x, target.y);
  gl.uniform2f(uniform("u_drag"), dragX, dragY);
  gl.uniform1f(uniform("u_reach"), drag.value.reach * grown());
  gl.uniform1f(uniform("u_press"), press);
  gl.uniform1f(uniform("u_speed"), speed);
  gl.uniform1f(uniform("u_width"), width);
  gl.uniform1f(uniform("u_height"), height);
  gl.uniform1f(uniform("u_duration"), duration);
  gl.uniform4fv(uniform("u_waves[0]"), rings);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.POINTS, 0, dots);
}

const loop = useRafFn(
  ({ delta }) => {
    const step = Math.min(delta || 16, 32) / 1000;
    const { omega, zeta } = drag.value;
    const goal = holding ? held(performance.now()) : 0;
    press += (goal - press) * Math.min(1, step * 12);
    if (!holding && press < 0.005) press = 0;
    const furthest = drag.value.pull * grown();
    trail.vx += (omega * omega * (target.x - trail.x) - 2 * zeta * omega * trail.vx) * step;
    trail.vy += (omega * omega * (target.y - trail.y) - 2 * zeta * omega * trail.vy) * step;
    trail.x += trail.vx * step;
    trail.y += trail.vy * step;

    const gapX = target.x - trail.x;
    const gapY = target.y - trail.y;
    const gap = Math.hypot(gapX, gapY);
    const still = gap < 0.25 && Math.hypot(trail.vx, trail.vy) < 2;
    const pull = still ? 0 : (furthest * Math.tanh(gap / furthest)) / (gap || 1);

    for (const ring of waves) ring.age += step;
    waves = waves.filter((ring) => ring.age < wave.value.duration * ring.scale);

    draw(gapX * pull, gapY * pull);
    if (still && !waves.length && !holding && !press) loop.pause();
  },
  { immediate: false },
);

/** The pointer's place on the cloth, or nothing when it is not over it. */
function locate(event: MouseEvent) {
  if (reducedMotion.value === "reduce" || !ready.value) return;
  const box = root.value?.getBoundingClientRect();
  if (!box) return;
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  return x >= 0 && y >= 0 && x <= box.width && y <= box.height ? { x, y } : undefined;
}

let inside = false;
useEventListener(
  "pointermove",
  (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const point = locate(event);
    if (!point) {
      inside = false;
      return;
    }
    // Coming in from outside starts at rest, so the cloth does not snap across.
    if (!inside) Object.assign(trail, { ...point, vx: 0, vy: 0 });
    inside = true;
    Object.assign(target, point);
    loop.resume();
  },
  { passive: true },
);

// A click, not a press, so a finger that scrolls the page sends no wave.
const CONTROLS = "a, button, input, textarea, label, code, [role], [tabindex], .site-card";
/** A press this short is a plain click. */
const TAP = 0.15;
let pressedAt: number | undefined;
let holding = false;

/** How far a hold has come at this time, from 0 to 1. */
function held(now: number) {
  if (pressedAt === undefined) return 0;
  return Math.min(1, Math.max(0, (now - pressedAt) / 1000 - TAP) / wave.value.hold);
}

/** Where on the cloth the event is, unless it is on a control or a card. */
function bare(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest(CONTROLS)) return;
  return locate(event);
}

/** Moves the drag to a place without a swing, for a touch that never hovered. */
function rest(point: { x: number; y: number }) {
  if (inside) return;
  Object.assign(target, point);
  Object.assign(trail, { ...point, vx: 0, vy: 0 });
}

useEventListener("pointerdown", (event: PointerEvent) => {
  const point = event.isPrimary && event.button === 0 ? bare(event) : undefined;
  pressedAt = point && event.timeStamp;
  holding = Boolean(point);
  if (!point) return;
  rest(point);
  loop.resume();
});
// The time of the press stays for the `click` that follows the release.
const release = () => (holding = false);
useEventListener(["pointerup", "pointercancel", "contextmenu", "blur"], release);

useEventListener("click", (event: MouseEvent) => {
  // 1 for a tap, up to the boost for a long hold.
  const scale = 1 + (wave.value.boost - 1) * held(event.timeStamp);
  pressedAt = undefined;
  const point = bare(event);
  if (!point) return;
  waves = [...waves, { ...point, age: 0, scale }].slice(-Math.min(wave.value.max, RINGS));
  rest(point);
  loop.resume();
});

useResizeObserver(root, weave);
// A browser may take the GPU back. The CSS dots stand in until it returns it.
useEventListener(canvas, "webglcontextlost", (event: Event) => {
  event.preventDefault();
  loop.pause();
  cloth = undefined;
  ready.value = false;
});
useEventListener(canvas, "webglcontextrestored", weave);
// The theme class lands on the page before the next frame, and the color with it.
watch(
  () => colorMode.value,
  () => requestAnimationFrame(weave),
);
</script>

<template>
  <div ref="root" aria-hidden="true" class="pointer-events-none">
    <div :class="['relative size-full', !ready && 'hero-dots']">
      <canvas
        ref="canvas"
        class="absolute inset-0 size-full mask-[linear-gradient(to_bottom,transparent,#000_20%,#000_70%,transparent)]"
      />
    </div>
  </div>
</template>
