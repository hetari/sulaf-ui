import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import type { AudioSource } from "../audio-player";

export interface AudioClipItem {
  /** A key for the row. Defaults to the title. */
  id?: string;
  /** The audio file. */
  src: AudioSource;
  /** Name of the clip. */
  title: string;
  /** Beats per minute. */
  bpm?: number;
  /** The musical key, such as `A minor`. */
  key?: string;
}

export interface AudioClipListProps extends PrimitiveProps {
  /** The clips, in the order they show. */
  clips: AudioClipItem[];
  /**
   * Guess the tempo and key that a clip does not give, from its sound.
   * A guess can be wrong, such as half or double the tempo.
   */
  analyze?: boolean;
  /** Name of the list for screen readers. */
  label?: string;
  /** Turns off the motion of every row. */
  disableAnimation?: boolean;
  /** Extra classes for the list. */
  class?: HTMLAttributes["class"];
}

export type AudioClipListEmits = {
  /** A clip started to play. */
  play: [clip: AudioClipItem];
};

/** Props of one row. The list renders it. */
export interface AudioClipProps {
  /** The clip of this row. */
  clip: AudioClipItem;
  /** Guess the tempo and key that the clip does not give. */
  analyze?: boolean;
}
