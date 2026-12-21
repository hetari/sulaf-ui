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

`FileUpload` lets people pick, drop, or paste files. It shows a preview and the upload progress of each file. Use it for avatars, attachments and import forms. The optional `FileLibrary` keeps uploaded files in the browser, so people can add them again without a new upload.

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

::api-reference{item="reka/file-upload"}
::

::api-reference{item="reka/file-library"}
::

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

## Notes

### FileUpload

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

### FileUploadList

The animated list of files. It takes `class`, and its slot gives `items`, an array of `{ file, key }`.

### FileUploadItem

One row. Its slot gives `file` and `state`.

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

| Data Attribute    | Value                           |
| :---------------- | :------------------------------ |
| `[data-dragging]` | Present on a chip that you drag |

A file is saved after `upload` succeeds, with its result. Without `upload`, it is saved at once. When you add it again, `success` gives the same result, so return plain data such as an id or a URL.

The library cannot tell if your server deleted a file. Keep `duration` shorter than the time your server keeps files.

The `disableAnimation` prop of `FileUpload` also applies to the library.

`useFileLibrary(key, duration)` gives `files`, `save`, `forget`, and `refresh`, for your own design.

### FileLibraryBadge

A mark in a row that came from saved files. It shows a check badge. Use its slot for your own logo.

### CSS Variables

The install adds `--success` for light and dark themes. It colors the "Uploaded" text.
