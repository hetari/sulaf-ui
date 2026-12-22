import type { HTMLAttributes, TeleportProps } from "vue";

export type ImageZoomProps = {
  /** Whether the image is enlarged. Use with `v-model:open`. */
  open?: boolean;
  /** Whether it starts enlarged, when uncontrolled. */
  defaultOpen?: boolean;
  /** Name of the enlarged view, for screen readers. */
  label?: string;
  /** Name of the close button, for screen readers. */
  closeLabel?: string;
  /** Where the enlarged view is rendered. Defaults to Reka `ConfigProvider` `teleportTo`, then `body`. */
  to?: TeleportProps["to"];
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  /** Classes of the thumbnail button. */
  class?: HTMLAttributes["class"];
  /** Classes of the enlarged view, such as a higher `z-*`. The backdrop covers its background. */
  contentClass?: HTMLAttributes["class"];
};

export type ImageZoomEmits = {
  /** The image was enlarged or closed. */
  "update:open": [open: boolean];
  /** `Escape` was pressed in the enlarged view. Call `preventDefault()` to keep it open. */
  escapeKeyDown: [event: KeyboardEvent];
};
