---
title: Cropper
description: Crop an image or video with resize handles, zoom, rotation and flip.
new: true
component: true
links:
  Reka UI:
    Slider Area: https://reka-ui.com/docs/components/slider-area
    Primitive: https://reka-ui.com/docs/utilities/primitive
  VueUse:
    reactiveOmit: https://vueuse.org/shared/reactiveOmit/
    useElementSize: https://vueuse.org/core/useElementSize/
    useEventListener: https://vueuse.org/core/useEventListener/
    useObjectUrl: https://vueuse.org/core/useObjectUrl/
    watchDebounced: https://vueuse.org/shared/watchDebounced/
item: reka/cropper
---

::component-preview
---

name: cropper/basic
align: center
customize: true
replay: true
---

::

`Cropper` lets you pick a part of an image or video. Drag the box to move it, drag a handle to resize it, and drag outside the box to move the image. Drag just outside a corner to rotate the image. The image zooms in as needed, so the crop area never shows empty space. Zoom with the mouse wheel or a pinch.

## Installation

::install-tabs{item="reka/cropper"}
::

The handles use `SliderArea`, so you need `reka-ui` 2.12 or later.

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Cropper,
  CropperGrid,
  CropperHandle,
  CropperFile,
  CropperSelection,
} from "@/components/cropper";
</script>

<template>
  <Cropper>
    <CropperFile src="/photo.jpg" />
    <CropperSelection>
      <CropperGrid />
      <CropperHandle position="bottom-right" />
    </CropperSelection>
  </Cropper>
</template>
```

## API Reference

### Cropper

The root has a 16:9 ratio and the full width. Set another size with `class`. Crop areas are in pixels of the cropper.

| Prop                    | Type                      | Default          | Description                                                  |
| :---------------------- | :------------------------ | :--------------- | :----------------------------------------------------------- |
| `aspectRatio`           | `number`                  | —                | Width divided by height. Free when not set.                  |
| `cropShape`             | `'rectangle' \| 'circle'` | `"rectangle"`    | A circle always has a ratio of 1.                            |
| `fixedCropArea`         | `boolean`                 | `false`          | The image moves and the crop area stays still.               |
| `fit`                   | `'contain' \| 'cover'`    | `"contain"`      | How the image fills the cropper at a zoom of 1.              |
| `crop`                  | `Rect`                    | —                | Controlled crop area. Use with `v-model:crop`.               |
| `initialCrop`           | `Rect`                    | 80% of the image | Crop area at start and after a reset.                        |
| `minWidth`, `minHeight` | `number`                  | `40`             | Smallest crop area.                                          |
| `maxWidth`, `maxHeight` | `number`                  | `Infinity`       | Largest crop area.                                           |
| `zoom`                  | `number`                  | —                | Controlled zoom. Use with `v-model:zoom`.                    |
| `defaultZoom`           | `number`                  | `1`              | Zoom at start.                                               |
| `minZoom`, `maxZoom`    | `number`                  | `1`, `5`         | Zoom limits.                                                 |
| `zoomStep`              | `number`                  | `0.1`            | Zoom change for one step of the mouse wheel.                 |
| `rotation`              | `number`                  | —                | Controlled rotation in degrees. Use with `v-model:rotation`. |
| `defaultRotation`       | `number`                  | `0`              | Rotation at start.                                           |
| `flip`                  | `Flip`                    | —                | Controlled flip. Use with `v-model:flip`.                    |
| `defaultFlip`           | `Flip`                    | both `false`     | Flip at start.                                               |
| `nudgeStep`             | `number`                  | `1`              | Pixels that an arrow key moves.                              |
| `disabled`              | `boolean`                 | `false`          | Turns off all input.                                         |
| `disableAnimation`      | `boolean`                 | `false`          | Turns off all animation.                                     |
| `as`                    | `AsTag \| Component`      | `"div"`          | Element or component to render.                              |
| `asChild`               | `boolean`                 | `false`          | Merges the root into its child.                              |

| Event             | Payload    | Description                                      |
| :---------------- | :--------- | :----------------------------------------------- |
| `update:crop`     | `Rect`     | The crop area changed.                           |
| `update:zoom`     | `number`   | The zoom changed.                                |
| `update:rotation` | `number`   | The rotation changed.                            |
| `update:flip`     | `Flip`     | The flip changed.                                |
| `cropComplete`    | `CropData` | The result changed. Fires once the changes stop. |

The default slot gives `cropper`.

### CropperFile

The image or video to crop. Every cropper needs one. A flip, a quarter turn and a reset animate, unless the user asks for reduced motion. It accepts every `img` or `video` attribute. A file from another site needs `crossorigin="anonymous"`, or saving fails.

| Prop  | Type                 | Default  | Description                |
| :---- | :------------------- | :------- | :------------------------- |
| `src` | `string`             | required | URL of the image or video. |
| `as`  | `AsTag \| Component` | `"img"`  | Use `"video"` for a video. |

### CropperSelection

The crop area. It moves with a drag or with the arrow keys. Put the grid and the handles inside it.

### CropperHandle

| Prop        | Type             | Default  | Description                                            |
| :---------- | :--------------- | :------- | :----------------------------------------------------- |
| `position`  | `HandlePosition` | required | Side or corner that the handle resizes.                |
| `rotatable` | `boolean`        | `true`   | A drag just outside a corner handle rotates the image. |

It also accepts `as` and `asChild`. Handles are hidden when `fixedCropArea` is on.

### CropperRotateHandle

An invisible area just outside a corner. A drag rotates the image around the center of the crop area. Hold Shift to snap to 15 degrees. Corner handles include it, so add it yourself only when `fixedCropArea` hides them or you want your own.

| Prop       | Type             | Default  | Description                   |
| :--------- | :--------------- | :------- | :---------------------------- |
| `position` | `CornerPosition` | required | Corner that the area sits on. |

It also accepts `as` and `asChild`. In code, use `rotateBy` or `v-model:rotation`.

### CropperGrid

| Prop   | Type                         | Default        | Description                 |
| :----- | :--------------------------- | :------------- | :-------------------------- |
| `axis` | `'horizontal' \| 'vertical'` | `"horizontal"` | Direction of the two lines. |

### CropperContext

Gives `cropper` to its slot, for controls inside the root.

### CropperRootProvider

The root for a cropper that you create with `useCropper`. Pass the result as `value`. It also takes `as`, `asChild` and `disableAnimation`.

### useCropper

`useCropper(options, listeners)` takes the props of `Cropper`, without `as`, `asChild`, `class` and `disableAnimation`. It returns:

| Name                                                      | Description                                                  |
| :-------------------------------------------------------- | :----------------------------------------------------------- |
| `crop`, `zoom`, `rotation`, `flip`                        | Current values.                                              |
| `cropData`                                                | Crop in pixels of the source image, after rotation and flip. |
| `ready`                                                   | The image and the cropper have a size.                       |
| `dragging`                                                | A drag is in progress.                                       |
| `setCrop(rect)`                                           | Sets the crop area.                                          |
| `moveBy(x, y)`, `panBy(x, y)`                             | Moves the crop area or the image.                            |
| `setZoom(value)`, `zoomBy(delta)`                         | Changes the zoom.                                            |
| `setRotation(degrees)`, `rotateBy(degrees)`               | Changes the rotation.                                        |
| `setFlip(flip)`, `flipHorizontally()`, `flipVertically()` | Changes the flip.                                            |
| `reset()`                                                 | Goes back to the start values.                               |
| `getCroppedImage(options)`                                | Resolves to a `Blob` of the cropped part.                    |
| `getCroppedVideo(options)`                                | Records the cropped video and resolves to a `Blob`.          |
| `save(fileName)`                                          | Downloads the cropped image or video.                        |
| `saving`                                                  | A video is being recorded.                                   |

A video is recorded while it plays once, so saving takes as long as the video. The result has no sound. Keep the tab open until it ends.

### Keyboard

| Key                           | Action                                        |
| :---------------------------- | :-------------------------------------------- |
| Arrow keys                    | Moves the crop area or the focused handle.    |
| Shift + Arrow keys            | Moves ten times as far.                       |
| Arrow keys on a rotate handle | Rotates by 1 degree, or 15 with Shift.        |
| + / -                         | Zooms in or out when the crop area has focus. |
| Tab / Shift + Tab             | Moves between the crop area and the handles.  |

#### Exported types

| Name                       | Shape                                                                                                    | Description                      |
| :------------------------- | :------------------------------------------------------------------------------------------------------- | :------------------------------- |
| `CornerPosition`           | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'`                                           | A corner.                        |
| `CropData`                 | `Rect & { rotation, flip }`                                                                              | The result of a crop.            |
| `CroppedImageOptions`      | `{ type?, quality? }`                                                                                    | Format of `getCroppedImage`.     |
| `CroppedVideoOptions`      | `{ type?, fps? }`                                                                                        | Format of `getCroppedVideo`.     |
| `CropperEmits`             | —                                                                                                        | Events of `Cropper`.             |
| `CropperGridProps`         | —                                                                                                        | Props of `CropperGrid`.          |
| `CropperHandleProps`       | —                                                                                                        | Props of `CropperHandle`.        |
| `CropperFileProps`         | —                                                                                                        | Props of `CropperFile`.          |
| `CropperListeners`         | —                                                                                                        | Second argument of `useCropper`. |
| `CropperOptions`           | —                                                                                                        | First argument of `useCropper`.  |
| `CropperProps`             | —                                                                                                        | Props of `Cropper`.              |
| `CropperRotateHandleProps` | —                                                                                                        | Props of `CropperRotateHandle`.  |
| `CropperRootProviderProps` | —                                                                                                        | Props of `CropperRootProvider`.  |
| `CropperSelectionProps`    | —                                                                                                        | Props of `CropperSelection`.     |
| `Flip`                     | `{ horizontal, vertical }`                                                                               | Flip state.                      |
| `HandlePosition`           | `'top' \| 'bottom' \| 'left' \| 'right' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | Side or corner.                  |
| `Point`                    | `{ x, y }`                                                                                               | A point in pixels.               |
| `Rect`                     | `Point & Size`                                                                                           | A box in pixels.                 |
| `Size`                     | `{ width, height }`                                                                                      | A size in pixels.                |
| `UseCropperReturn`         | —                                                                                                        | Result of `useCropper`.          |

### Package exports

```typescript
import {
  Cropper,
  CropperContext,
  CropperGrid,
  CropperHandle,
  CropperFile,
  CropperRootProvider,
  CropperRotateHandle,
  CropperSelection,
  useCropper,
} from "@/components/cropper";

export type {
  CornerPosition,
  CropData,
  CroppedImageOptions,
  CroppedVideoOptions,
  CropperEmits,
  CropperGridProps,
  CropperHandleProps,
  CropperFileProps,
  CropperListeners,
  CropperOptions,
  CropperProps,
  CropperRotateHandleProps,
  CropperRootProviderProps,
  CropperSelectionProps,
  Flip,
  HandlePosition,
  Point,
  Rect,
  Size,
  UseCropperReturn,
} from "@/components/cropper";
```

## Examples

### Aspect ratio

Lock the shape of the crop area.

::component-preview
---

name: cropper/aspect-ratio
align: center
customize: true
replay: true
---

::

### Circle crop

A round crop area, for avatars. The result has transparent corners.

::component-preview
---

name: cropper/circle
align: center
customize: true
replay: true
---

::

### Initial crop

Start with your own crop area.

::component-preview
---

name: cropper/initial-crop
align: center
customize: true
replay: true
---

::

### Controlled zoom

Bind the zoom with `v-model:zoom`.

::component-preview
---

name: cropper/controlled-zoom
align: center
customize: true
replay: true
---

::

### Zoom limits

Set the smallest and largest zoom.

::component-preview
---

name: cropper/zoom-limits
align: center
customize: true
replay: true
---

::

### Rotation

Drag just outside a corner, or bind the rotation with `v-model:rotation`.

::component-preview
---

name: cropper/rotation
align: center
customize: true
replay: true
---

::

### Flip

Mirror the image on each axis.

::component-preview
---

name: cropper/flip
align: center
customize: true
replay: true
---

::

### Min and max size

Limit the size of the crop area.

::component-preview
---

name: cropper/size-limits
align: center
customize: true
replay: true
---

::

### Fixed crop area

The image moves under a still crop area.

::component-preview
---

name: cropper/fixed
align: center
customize: true
replay: true
---

::

### Crop preview

Get the cropped image and show it.

::component-preview
---

name: cropper/preview
align: center
customize: true
replay: true
---

::

### Reset

Go back to the start values.

::component-preview
---

name: cropper/reset
align: center
customize: true
replay: true
---

::

### Events

Follow the changes as they happen.

::component-preview
---

name: cropper/events
align: center
customize: true
replay: true
---

::

### Context

Control the cropper from inside with `CropperContext`.

::component-preview
---

name: cropper/context
align: center
customize: true
replay: true
---

::

### Root provider

Control the cropper from outside with `useCropper`.

::component-preview
---

name: cropper/root-provider
align: center
customize: true
replay: true
---

::

### File upload

Crop a file from your device.

::component-preview
---

name: cropper/file-upload
align: center
customize: true
replay: true
---

::

### Video

Crop the current frame of a video.

::component-preview
---

name: cropper/video
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, a flip, a quarter turn and a reset happen at once.

::component-preview
---

name: cropper/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

The crop area and each handle take focus. Each follows the [WAI-ARIA Slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/).

| Key                             | Description                                     |
| :------------------------------ | :---------------------------------------------- |
| `Arrow keys`                    | Move the crop area or the focused handle.       |
| `Shift + Arrow keys`            | Move ten times as far.                          |
| `Arrow keys` on a rotate handle | Rotate by 1 degree, or 15 degrees with `Shift`. |
| `+` / `-`                       | Zoom in or out when the crop area has focus.    |
| `Tab` / `Shift + Tab`           | Move between the crop area and the handles.     |
