import type { PrimitiveProps } from "reka-ui";
import type { ComputedRef, HTMLAttributes } from "vue";

import type { useHeatmapTooltip } from "./useHeatmapTooltip";

export type HeatmapMotionProps = {
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
};

export type HeatmapProps = HeatmapMotionProps & {
  /** First day. Default: 1 January, or one year ago with `githubUsername`. */
  startDate?: Date;
  /** Last day. Default: 31 December, or today with `githubUsername`. */
  endDate?: Date;
  /** Contribution count for each day, keyed by `YYYY-MM-DD`. */
  data?: Record<string, number>;
  /** GitHub username to get contributions for. Replaces `data`. */
  githubUsername?: string;
  /**
   * Smallest contribution count of each level, from level 0, in ascending order.
   * @default [0, 1, 3, 5, 7]
   */
  thresholds?: number[];
  /**
   * Cell classes, one for each level. Levels after the last class use the last class.
   * @default ['bg-muted', 'bg-primary/25', 'bg-primary/50', 'bg-primary/75', 'bg-primary']
   */
  palette?: string[];
};

export type HeatmapCellProps = {
  /** The day this cell shows. */
  cell: HeatmapCellProp;
};

export type HeatmapCellEmits = {
  /** The cell was clicked or selected. */
  click: [cell: HeatmapCellProp];
};

export type HeatmapLegendProps = {
  /** Text at the start of the legend. */
  label?: string;
};

export type HeatmapWeekdaysProps = {
  /**
   * Show every weekday label, not only Mon, Wed, and Fri.
   * @default false
   */
  showAll?: boolean;
};

/** Props of the parts that render one element. */
export type HeatmapPartProps = PrimitiveProps & {
  class?: HTMLAttributes["class"];
};

export type HeatmapEmits = {
  /** A cell was clicked, or activated with Enter or Space. */
  "click:cell": [cell: HeatmapCellProp];
};

export type HeatmapDataRootContext = {
  /** ID of the header, which names the heatmap. */
  id: string;
  cells: ComputedRef<HeatmapCellProp[]>;
  totalContributions: ComputedRef<number>;
  isLoading: ComputedRef<boolean>;
  isError: ComputedRef<boolean>;
  thresholds: ComputedRef<number[]>;
  palette: ComputedRef<string[]>;
  disableAnimation: ComputedRef<boolean>;
  onCellClick: (cell: HeatmapCellProp) => void;
  /** Key of the one cell in the tab order. */
  tabStop: ComputedRef<string | undefined>;
  setTabStop: (key: string) => void;
  /** The one tooltip that all cells share. */
  tooltip: ReturnType<typeof useHeatmapTooltip>;
};

export type HeatmapCellProp = {
  /** `YYYY-MM-DD` */
  key: string;
  row: number;
  col: number;
  date: Date;
  /** Such as `Jan 1, 2024`. */
  dateLabel: string;
  /** Such as `Mon`. */
  weekdayLabel: string;
  contributions: number;
  level: number;
};
