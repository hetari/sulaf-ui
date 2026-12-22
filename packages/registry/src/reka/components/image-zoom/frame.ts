/** Space kept free around the enlarged image, in pixels. The top holds the close button. */
const INLINE_SPACE = 32;
const BLOCK_SPACE = 128;

/** Where the enlarged image sits: centred in the viewport, as large as its ratio allows. */
export function zoomFrame(ratio: number, viewport: { width: number; height: number }) {
  const width = Math.max(
    0,
    Math.min(viewport.width - INLINE_SPACE, (viewport.height - BLOCK_SPACE) * ratio),
  );
  const height = width / ratio;

  return {
    left: (viewport.width - width) / 2,
    top: (viewport.height - height) / 2,
    width,
    height,
  };
}
