import type {
  ListboxContentProps,
  ListboxItemEmits,
  ListboxItemProps,
  ListboxRootEmits,
  ListboxRootProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

/** Which part of an item the box must cover to select it. */
export type MarqueeSelectIntersect = "touch" | "center" | "cover";

// Comment each prop and event: the docs and the MCP server read them from here.
/** Props of `MarqueeSelect`: every Reka `ListboxRoot` prop, and the box settings. */
export type MarqueeSelectProps = ListboxRootProps &
  WithClass & {
    /**
     * When the box selects an item: as soon as it touches it, when it covers its center, or when it
     * holds it whole.
     * @default "touch"
     */
    intersect?: MarqueeSelectIntersect;
    /**
     * How far the pointer moves, in pixels, before a press becomes a drag.
     * @default 4
     * @preview min=1 max=24 step=1
     */
    threshold?: number;
    /** What a screen reader hears when the selection settles. `count` is `0` when it is cleared. */
    announcement?: (count: number) => string;
    /** Turns all animation off. Reduced motion is followed even when this is `false`. */
    disableAnimation?: boolean;
  };

/** Events of `MarqueeSelect`. */
export type MarqueeSelectEmits = ListboxRootEmits & {
  /** The pointer moved far enough and the box appeared. */
  marqueeStart: [];
  /** The drag ended. `canceled` is `true` after Escape, when the old selection is back. */
  marqueeEnd: [payload: { canceled: boolean }];
};

/** Props of `MarqueeSelectContent`. */
export type MarqueeSelectContentProps = ListboxContentProps &
  WithClass & {
    /** Classes for the scroll area, such as its maximum height. `class` styles the list inside it. */
    scrollClass?: HTMLAttributes["class"];
  };

/** Props of `MarqueeSelectItem`. */
export type MarqueeSelectItemProps = ListboxItemProps & WithClass;
/** Events of `MarqueeSelectItem`. */
export type MarqueeSelectItemEmits = ListboxItemEmits;
