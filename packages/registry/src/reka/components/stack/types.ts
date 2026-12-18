import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type StackSide = "top" | "bottom";

export interface StackProps extends PrimitiveProps {
  /** Open state. Use with `v-model:expanded`. */
  expanded?: boolean;
  /** Open state at start, when you do not use `v-model:expanded`. */
  defaultExpanded?: boolean;
  /** The side the hidden items peek out from. */
  side?: StackSide;
  /** How many items show when the stack is collapsed. @preview min=1 max=6 step=1 */
  itemCount?: number;
  /** How many items show when the stack is expanded. All items show if you leave it out. @preview min=1 max=10 step=1 */
  expandedItemCount?: number;
  /** Space between the items when expanded, in px. @preview min=0 max=32 step=1 */
  gap?: number;
  /** How much smaller each item behind the first one gets. @preview min=0 max=0.2 step=0.01 */
  scale?: number;
  /** How far each item behind the first one moves when collapsed, in px. @preview min=0 max=24 step=1 */
  offset?: number;
  /** Expand when the pointer or focus is inside. Without it, control the stack with `v-model:expanded`. */
  expandOnHover?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type StackEmits = {
  /** The open state changed. */
  "update:expanded": [expanded: boolean];
};

export interface StackItemProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface StackRootContext {
  side: StackSide;
  itemCount: number;
  expandedItemCount: number;
  gap: number;
  scale: number;
  offset: number;
  expanded: boolean;
  disableAnimation: boolean;
  /** Motion is on: `disableAnimation` is off, and the first layout is painted. */
  animated: boolean;
  /** Natural height of each item, by index. */
  sizes: number[];
  setSize: (index: number, size: number) => void;
}
