import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import type { AudioMarker } from "../audio-player";

export interface AudioChaptersProps extends PrimitiveProps {
  /** The chapters, each with its start in seconds and its title. */
  chapters: AudioMarker[];
  /** Name of the list for screen readers. */
  label?: string;
  /** Extra classes for the list. */
  class?: HTMLAttributes["class"];
}

export type AudioChaptersEmits = {
  /** You picked a chapter, with its start in seconds. */
  select: [start: number];
};
