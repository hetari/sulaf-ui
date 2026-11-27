import { type MaybeRefOrGetter, computed, toValue } from "vue";

import type {
  BorderBeamColor,
  BorderBeamColorStops,
  BorderBeamProps,
  BorderBeamThemeColors,
} from "./types";

const DEFAULT_BEAM_COLOR = "var(--primary, #60a5fa)";

export function isBorderBeamThemeColors(
  color: BorderBeamColor | undefined,
): color is BorderBeamThemeColors {
  return (
    color !== undefined &&
    typeof color === "object" &&
    !Array.isArray(color) &&
    ("light" in color || "dark" in color)
  );
}

export function resolveBorderBeamStopsForScheme(
  theme: BorderBeamThemeColors,
  scheme: "light" | "dark",
  fallback: BorderBeamColorStops = DEFAULT_BEAM_COLOR,
): BorderBeamColorStops {
  const primary = scheme === "dark" ? theme.dark : theme.light;
  const alternate = scheme === "dark" ? theme.light : theme.dark;
  return primary ?? alternate ?? fallback;
}

export function buildBorderBeamGradient(
  colors: BorderBeamColorStops,
  length: number,
  mode?: "comet" | "spectrum",
  lengthEnd?: number,
): string {
  const angle = "var(--border-beam-angle)";

  if (typeof colors === "string") {
    return `conic-gradient(from ${angle}, transparent, ${colors} ${length}%, transparent calc(${length}% * 1.2))`;
  }

  if (colors.length === 0) {
    return buildBorderBeamGradient(DEFAULT_BEAM_COLOR, length);
  }

  if (colors.length === 1) {
    return buildBorderBeamGradient(colors[0]!, length);
  }

  const useSpectrum = mode === "spectrum" || (mode !== "comet" && colors.length >= 3);

  if (useSpectrum) {
    const stops = colors.join(", ");
    const closed = `${stops}, ${colors[0]}`;
    return `conic-gradient(from ${angle}, ${closed})`;
  }

  const tail = lengthEnd ?? Math.min(length + 6 * Math.max(colors.length - 1, 1), 100);
  const span = Math.max(tail - length, 1);
  const step = colors.length > 1 ? span / (colors.length - 1) : 0;

  const stops = colors.map((color, index) => {
    const at = index === 0 ? length : Math.min(length + step * index, 100);
    return `${color} ${at}%`;
  });

  return `conic-gradient(from ${angle}, transparent, ${stops.join(", ")}, transparent calc(${tail}% * 1.2))`;
}

export type BorderBeamRingOptions = Pick<
  BorderBeamProps,
  "revealOn" | "reveal" | "showOnTouch" | "pressScale"
>;

export function useBorderBeamRing(props: MaybeRefOrGetter<BorderBeamRingOptions>) {
  const revealOn = computed(() => toValue(props).revealOn);
  const reveal = computed(() => toValue(props).reveal);
  const pressScale = computed(() => toValue(props).pressScale);

  const isControlled = computed(() => reveal.value !== undefined);

  const ringRevealClasses = computed(() => {
    const classes: string[] = [];

    if (isControlled.value) {
      classes.push(
        reveal.value
          ? "opacity-100 [animation-play-state:running]"
          : "opacity-0 [animation-play-state:paused]",
      );
      classes.push("transition-opacity duration-500 ease-out");
      return classes;
    }

    if (revealOn.value !== "hover" && revealOn.value !== "press") return classes;

    classes.push(
      "opacity-0 [animation-play-state:paused]",
      "transition-opacity duration-500 ease-out",
    );

    if (revealOn.value === "hover") {
      classes.push(
        "group-hover/beam:opacity-100",
        "group-hover/beam:[animation-play-state:running]",
      );
    }

    if (revealOn.value === "press") {
      classes.push(
        "group-active/beam:opacity-100",
        "group-active/beam:[animation-play-state:running]",
      );
    }

    if (pressScale.value) {
      classes.push(
        "group-active/beam:translate-y-px",
        "group-active/beam:scale-[0.97]",
        "[transition:opacity_500ms_ease-out,scale_150ms_ease-out,translate_150ms_ease-out]",
      );
    }

    return classes;
  });

  return { ringRevealClasses };
}
