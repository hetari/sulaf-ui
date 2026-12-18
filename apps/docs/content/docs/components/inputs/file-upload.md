---
title: File Upload
description: A file upload with drag and drop, previews, and progress for each file.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Progress: https://www.shadcn-vue.com/docs/components/progress
item: reka/file-upload
---

::component-preview
---

name: file-upload/basic
align: center
customize: true
replay: true
---

::

`FileUpload` lets people pick, drop, or paste files. It shows a preview and the upload progress of each file. The optional `FileLibrary` keeps uploaded files in the browser, so people can add them again without a new upload.

## Installation

::steps

:::step
Install the main component:
:::

:::install-tabs{item="reka/file-upload"}
:::

:::step
Install the optional parts that you need:
:::

`FileLibrary`:

:::install-tabs{compact item="reka/file-library"}
:::

::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadItemRetry,
  FileUploadList,
  FileUploadPanel,
  FileUploadTrigger,
} from "@/components/file-upload";
</script>

<template>
  <FileUpload>
    <FileUploadDropzone>
      <FileUploadTrigger />
    </FileUploadDropzone>
    <FileUploadPanel>
      <FileUploadList>
        <FileUploadItem>
          <FileUploadItemPreview />
          <FileUploadItemMetadata>
            <template #progress><FileUploadItemProgress /></template>
          </FileUploadItemMetadata>
          <FileUploadItemRetry />
          <FileUploadItemDelete />
        </FileUploadItem>
      </FileUploadList>
    </FileUploadPanel>
  </FileUpload>
</template>
```

### File Library

Put `FileLibrary` inside `FileUpload`. Add `FileLibraryBadge` to each row to mark saved files.

```vue
<script setup lang="ts">
import { FileLibrary, FileLibraryBadge } from "@/components/file-library";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadList,
  FileUploadPanel,
} from "@/components/file-upload";
</script>

<template>
  <FileUpload>
    <FileUploadDropzone />
    <FileUploadPanel>
      <FileUploadList>
        <FileUploadItem>
          <FileLibraryBadge />
        </FileUploadItem>
      </FileUploadList>
    </FileUploadPanel>
    <FileLibrary />
  </FileUpload>
</template>
```

## API Reference

### FileUpload

| Prop               | Type                                   | Default      | Description                                                           |
| :----------------- | :------------------------------------- | :----------- | :-------------------------------------------------------------------- |
| `modelValue`       | `File[]`                               | `[]`         | The chosen files. Use `v-model`.                                      |
| `accept`           | `string`                               | —            | File types to allow, such as `image/*,.pdf`.                          |
| `multiple`         | `boolean`                              | `false`      | Allows more than one file. If false, a new file replaces the old one. |
| `maxFiles`         | `number`                               | `Infinity`   | The most files the list can hold.                                     |
| `maxSize`          | `number`                               | `Infinity`   | The largest size of one file, in bytes.                               |
| `validate`         | `(file: File) => string \| undefined`  | —            | Return a message to reject a file.                                    |
| `upload`           | `FileUploadHandler`                    | —            | Sends one file. It runs for each new file.                            |
| `disabled`         | `boolean`                              | `false`      | Blocks changes.                                                       |
| `required`         | `boolean`                              | `false`      | A form needs a file before it sends.                                  |
| `name`             | `string`                               | —            | Name sent with a form.                                                |
| `getAnnouncement`  | `(change: FileUploadChange) => string` | English text | The text for screen readers. Change it to translate.                  |
| `disableAnimation` | `boolean`                              | `false`      | Turns all animation off. Reduced motion is followed even if false.    |
| `as`               | `AsTag \| Component`                   | `"div"`      | Element or component to render.                                       |
| `asChild`          | `boolean`                              | `false`      | Merges the root into its child.                                       |

| Event               | Payload                 | Description                                               |
| :------------------ | :---------------------- | :-------------------------------------------------------- |
| `update:modelValue` | `File[]`                | The list changed.                                         |
| `reject`            | `FileUploadRejection[]` | Some files were not allowed.                              |
| `success`           | `File, unknown`         | An upload worked. The second value is what `upload` gave. |
| `error`             | `File, unknown`         | An upload failed.                                         |

| Slot      | Props                 | Description |
| :-------- | :-------------------- | :---------- |
| `default` | `files`, `rejections` | The parts.  |

The component also exposes `open()`, `add(files)`, `remove(file)`, `clear()`, and `retry(file)` through a template ref.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-disabled]` | Present when disabled |

### FileUploadDropzone

The area that takes dropped and pasted files. A click opens the file dialog. It takes `as`, `asChild`, and `class`, and its slot gives `isDragging`.

An icon that is a direct child sits on a small tile. Put a `FileUploadTrigger` with `variant="link"` in your text for a "browse" link.

| Data Attribute    | Value                     |
| :---------------- | :------------------------ |
| `[data-dragging]` | Present under a drag      |
| `[data-invalid]`  | Present after a rejection |
| `[data-disabled]` | Present when disabled     |

### FileUploadTrigger

A [Button](https://www.shadcn-vue.com/docs/components/button) that opens the file dialog. It takes `variant` (default `"outline"`), `size`, `disabled`, `as`, `asChild`, and `class`.

### FileUploadPanel

A box around `FileUploadList`. It shows the file count and a "Clear all" button, and its height follows the list. With a panel, the dropzone and the list sit on one surface. It takes `as`, `asChild`, and `class`.

| Slot      | Props   | Description                               |
| :-------- | :------ | :---------------------------------------- |
| `default` | `files` | The list.                                 |
| `header`  | `files` | Replaces the file count and clear button. |

### FileUploadList

The animated list of files. It takes `class`, and its slot gives `items`, an array of `{ file, key }`.

### FileUploadItem

One row. Its slot gives `file` and `state`.

| Prop      | Type                 | Default  | Description                    |
| :-------- | :------------------- | :------- | :----------------------------- |
| `file`    | `File`               | Required | The file of this row.          |
| `as`      | `AsTag \| Component` | `"li"`   | Element to render.             |
| `asChild` | `boolean`            | `false`  | Merges the row into its child. |

| Data Attribute  | Value                                           |
| :-------------- | :---------------------------------------------- |
| `[data-status]` | `"idle" \| "uploading" \| "success" \| "error"` |

### FileUploadItemPreview

An image preview, or an icon for other files. It takes `as`, `asChild`, and `class`. Its slot gives `file` and `url`. Only images have a `url`.

### FileUploadFileIcon

The icon for the type of a file. Pass it the `file`. The preview and the saved files use it.

### FileUploadItemMetadata

The name and size of the file. It shows the percent and the sent size during an upload, then "Uploaded". A failed upload shows its error.

It takes `as`, `asChild`, and `class`. Put the progress bar in the `progress` slot. The `default` slot gives `file` and `state` and replaces the text. The `progress` slot still renders after it.

### FileUploadItemProgress

Built on top of [Progress](https://www.shadcn-vue.com/docs/components/progress). It renders only while the file uploads. It takes `class` and the Progress props, except `modelValue` and `max`.

### FileUploadItemDelete, FileUploadItemRetry, FileUploadClear

[Buttons](https://www.shadcn-vue.com/docs/components/button) that remove a file, upload a failed file again, or empty the list. Each takes `variant` (default `"ghost"`), `size`, `disabled`, `as`, `asChild`, and `class`. The retry button shows only after a failure. The clear button shows only when the list has files.

### FileLibrary

An add-on that shows the saved files as chips. Drag a chip to the dropzone, or click it. The file is not uploaded again.

| Prop         | Type     | Default     | Description                                |
| :----------- | :------- | :---------- | :----------------------------------------- |
| `storageKey` | `string` | `"default"` | Files with the same key share one library. |
| `duration`   | `number` | `604800000` | How long a file stays, in ms (7 days).     |
| `class`      | `string` | None        | Classes of the library.                    |

| Slot    | Props   | Description                              |
| :------ | :------ | :--------------------------------------- |
| `badge` | `entry` | A mark after the size. Empty by default. |
| `title` | None    | The heading.                             |
| `empty` | None    | The text with no saved files.            |
| `clear` | None    | The text of the delete all button.       |

| Data Attribute    | Value                           |
| :---------------- | :------------------------------ |
| `[data-dragging]` | Present on a chip that you drag |

A file is saved after `upload` succeeds, with its result. Without `upload`, it is saved at once. When you add it again, `success` gives the same result, so return plain data such as an id or a URL.

The library cannot tell if your server deleted a file. Keep `duration` shorter than the time your server keeps files.

The `disableAnimation` prop of `FileUpload` also applies to the library.

`useFileLibrary(key, duration)` gives `files`, `save`, `forget`, and `refresh`, for your own design.

### FileLibraryBadge

A mark in a row that came from saved files. It shows the Sulaf logo. Use its slot for your own logo.

| Prop    | Type     | Default              | Description          |
| :------ | :------- | :------------------- | :------------------- |
| `label` | `string` | `"From saved files"` | The accessible name. |
| `class` | `string` | None                 | Sets the color.      |

### CSS Variables

The install adds `--success` for light and dark themes. It colors the "Uploaded" text.

### Exported types

| Name                       | Shape                                                    | Description                      |
| :------------------------- | :------------------------------------------------------- | :------------------------------- |
| `FileUploadProps`          | Props above                                              | Props of `FileUpload`.           |
| `FileUploadEmits`          | Events above                                             | Events of `FileUpload`.          |
| `FileUploadHandler`        | `(file, options) => Promise<unknown>`                    | The `upload` prop.               |
| `FileUploadHandlerOptions` | `{ signal, onProgress }`                                 | `onProgress` takes `0` to `100`. |
| `FileUploadChange`         | `{ added, removed, rejected }`                           | Counts for `getAnnouncement`.    |
| `FileUploadContext`        | Root state and actions                                   | From the root context.           |
| `FileUploadItemContext`    | `{ file, state }`                                        | From the row context.            |
| `FileUploadState`          | `{ status, progress, error?, result?, saved? }`          | The upload of one file.          |
| `FileUploadStatus`         | `"idle" \| "uploading" \| "success" \| "error"`          | Status of an upload.             |
| `FileUploadRejection`      | `{ file, reason, message? }`                             | A file that was not allowed.     |
| `FileUploadRejectReason`   | `"type" \| "size" \| "count" \| "duplicate" \| "custom"` | Why it was not allowed.          |
| `FileUploadSavedFile`      | `{ file, uploaded, result? }`                            | A file from a library.           |
| `FileUploadButtonProps`    | Button props                                             | Props of the button parts.       |
| `FileUploadItemProps`      | `file`, `as`, `asChild`, `class`                         | Props of `FileUploadItem`.       |
| `FileUploadPartProps`      | `as`, `asChild`, `class`                                 | Props of the plain parts.        |
| `FileLibraryProps`         | Props above                                              | Props of `FileLibrary`.          |
| `FileLibraryEntry`         | `{ id, file, uploaded, result?, savedAt, expiresAt }`    | A saved file.                    |

### Package exports

```typescript
import { FileLibrary, FileLibraryBadge, useFileLibrary } from "@/components/file-library";
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadFileIcon,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadItemRetry,
  FileUploadList,
  FileUploadPanel,
  FileUploadTrigger,
  formatBytes,
  getFileKey,
  injectFileUploadContext,
  injectFileUploadItemContext,
} from "@/components/file-upload";

export type {
  FileUploadButtonProps,
  FileUploadChange,
  FileUploadContext,
  FileUploadEmits,
  FileUploadHandler,
  FileUploadHandlerOptions,
  FileUploadItemContext,
  FileUploadItemProps,
  FileUploadPartProps,
  FileUploadProps,
  FileUploadRejection,
  FileUploadRejectReason,
  FileUploadSavedFile,
  FileUploadState,
  FileUploadStatus,
} from "@/components/file-upload";
export type { FileLibraryEntry, FileLibraryProps } from "@/components/file-library";
```

## Examples

### Upload progress

Pass `upload`. Send the file, call `onProgress`, and stop when `signal` aborts. In this demo, each file fails once at 60%. Press Retry.

::component-preview
---

name: file-upload/progress
align: center
customize: true
replay: true
---

::

### Validation

Limit the type, size, and count. The slot gives the rejected files.

::component-preview
---

name: file-upload/validation
align: center
customize: true
replay: true
---

::

### Form

Set `name` to send the file with a form.

::component-preview
---

name: file-upload/form
align: center
customize: true
replay: true
---

::

### Saved files

Upload a file and remove it. Then add it again from its saved chip.

::component-preview
---

name: file-library/basic
align: center
customize: true
replay: true
---

::

### Custom logo

Use the `badge` slot of the library and the slot of `FileLibraryBadge`.

::component-preview
---

name: file-library/custom-logo
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, rows and the panel change at once.

::component-preview
---

name: file-upload/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/). The dropzone is for the pointer, so always add a `FileUploadTrigger` for the keyboard. Screen readers hear when files are added, removed, or rejected.

| Key              | Description                                        |
| :--------------- | :------------------------------------------------- |
| `Tab`            | Moves focus between the buttons.                   |
| `Enter`, `Space` | Presses the focused button.                        |
| `Ctrl` + `V`     | Adds the copied files, with focus in the dropzone. |

#### File Library

Drag and drop needs a mouse. A click or a key press adds a saved file in the same way, also on touch screens.

| Key              | Description                          |
| :--------------- | :----------------------------------- |
| `Tab`            | Moves focus between the saved files. |
| `Enter`, `Space` | Adds or deletes the focused file.    |

A file that is already in the list cannot be added again.
