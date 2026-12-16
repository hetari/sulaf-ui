import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { MaybeElement } from "@vueuse/core";
import type {
  FocusOutsideEvent,
  PointerDownOutsideEvent,
  PopoverArrowProps,
  PopoverContentEmits,
  PopoverContentProps,
  PrimitiveProps,
} from "reka-ui";
import type { ComputedRef, HTMLAttributes, Ref, ShallowRef } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

/** A CSS selector, or an element or component. Leave it out to center the step. */
export type TourTarget = string | MaybeElement | null;

export type TourProps = {
  /** Controls the tour. Use `v-model:open`. */
  open?: boolean;
  /** Open state at start. */
  defaultOpen?: boolean;
  /** Index of the current step. Use `v-model:value`. */
  value?: number;
  /** Index of the step at start. */
  defaultValue?: number;
  /** Blocks the page and keeps focus in the step. */
  modal?: boolean;
  /** A click outside the step closes the tour. */
  dismissible?: boolean;
  /** Space around the highlighted element, in px. */
  spotlightPadding?: number;
  /** Scrolls the target into view when the step changes. */
  autoScroll?: boolean;
  /** Default `side` of a step. */
  side?: PopoverContentProps["side"];
  /** Default `sideOffset` of a step, in px. */
  sideOffset?: number;
  /** Default `align` of a step. */
  align?: PopoverContentProps["align"];
  /** Default `alignOffset` of a step, in px. */
  alignOffset?: number;
};

export type TourEmits = PopoverContentEmits & {
  "update:open": [open: boolean];
  "update:value": [value: number];
  /** The user finished the last step. */
  complete: [];
  /** The user pressed `TourSkip`. */
  skip: [];
};

export type TourStepProps = Omit<PopoverContentProps, "reference"> &
  WithClass & {
    /** The element to highlight. Leave it out, or use a selector with no match, to center the step. */
    target?: TourTarget;
    /** The step cannot be skipped or dismissed. The user must go on with `TourNext`. */
    required?: boolean;
  };

export type TourStepEmits = {
  /** The step became the current step. */
  enter: [];
  /** The step stopped being the current step. */
  leave: [];
};

export type TourSpotlightProps = PrimitiveProps &
  WithClass & {
    /** Where to teleport the overlay. */
    to?: string | HTMLElement;
  };

export type TourSpotlightRingProps = TourSpotlightProps;

export type TourArrowProps = PopoverArrowProps & WithClass;

export type TourPartProps = PrimitiveProps & WithClass;

export type TourButtonProps = PrimitiveProps &
  WithClass & {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  };

export type TourStepCounterProps = TourPartProps & {
  /** Builds the text. The default is `1 / 3`. */
  format?: (current: number, total: number) => string;
};

/** A step as the root keeps it. */
export interface TourStepRecord {
  target: () => TourTarget | undefined;
  required: () => boolean;
  /** The place of the step in the page. */
  node: () => Node | undefined;
}

/** State that `Tour` shares with its parts. */
export interface TourContext {
  open: Ref<boolean>;
  /** Index of the current step. Change it with `goTo`. */
  value: ComputedRef<number>;
  total: ComputedRef<number>;
  isFirst: ComputedRef<boolean>;
  isLast: ComputedRef<boolean>;
  modal: ComputedRef<boolean>;
  side: ComputedRef<PopoverContentProps["side"]>;
  sideOffset: ComputedRef<number>;
  align: ComputedRef<PopoverContentProps["align"]>;
  alignOffset: ComputedRef<number>;
  /** The element of the current step. `null` when the step is centered. */
  targetElement: Readonly<ShallowRef<HTMLElement | null>>;
  /** The area to highlight, in viewport pixels. */
  spotlightRect: ComputedRef<{ x: number; y: number; width: number; height: number } | null>;
  clipPath: ComputedRef<string | undefined>;
  /** `true` for a moment after the step changes. */
  transitioning: Readonly<Ref<boolean>>;
  steps: Readonly<ShallowRef<TourStepRecord[]>>;
  registerStep: (step: TourStepRecord) => () => void;
  /** Puts the steps in the order of the page. */
  sortSteps: () => void;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  /** Closes the tour. */
  close: () => void;
  /** Emits `skip` and closes the tour. */
  skip: () => void;
  /** Whether the current step is `required`. */
  required: ComputedRef<boolean>;
  contentHandlers: {
    onEscapeKeyDown: (event: KeyboardEvent) => void;
    onPointerDownOutside: (event: PointerDownOutsideEvent) => void;
    onFocusOutside: (event: FocusOutsideEvent) => void;
    onInteractOutside: (event: PointerDownOutsideEvent | FocusOutsideEvent) => void;
    onOpenAutoFocus: (event: Event) => void;
    onCloseAutoFocus: (event: Event) => void;
  };
}

/** State that `TourStep` shares with its parts. */
export interface TourStepContext {
  index: ComputedRef<number>;
  /** The step has no element to point at. */
  centered: ComputedRef<boolean>;
  titleId: string;
  descriptionId: string;
}
