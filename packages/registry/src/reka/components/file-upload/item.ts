import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "file-upload",
  title: "File Upload",
  categories: ["inputs"],
  description: "A file upload with drag and drop, previews, and progress for each file.",
  cssVars: {
    light: { success: "oklch(0.52 0.13 150)" },
    dark: { success: "oklch(0.72 0.17 150)" },
  },
  meta: {
    docs: {
      whenToUse: ["People pick, drop or paste files, with a preview and progress for each one."],
      anatomy: `<FileUpload>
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
</FileUpload>`,
      dataAttributes: [
        { part: "FileUpload", name: "data-slot", values: "file-upload" },
        { part: "FileUpload", name: "data-disabled", values: "present when disabled" },
        { part: "FileUploadDropzone", name: "data-slot", values: "file-upload-dropzone" },
        { part: "FileUploadDropzone", name: "data-dragging", values: "present under a drag" },
        { part: "FileUploadDropzone", name: "data-invalid", values: "present after a rejection" },
        { part: "FileUploadDropzone", name: "data-disabled", values: "present when disabled" },
        { part: "FileUploadPanel", name: "data-slot", values: "file-upload-panel" },
        { part: "FileUploadList", name: "data-slot", values: "file-upload-list" },
        { part: "FileUploadItem", name: "data-slot", values: "file-upload-item" },
        {
          part: "FileUploadItem",
          name: "data-status",
          values: "idle | uploading | success | error",
        },
        { part: "FileUploadItemPreview", name: "data-slot", values: "file-upload-item-preview" },
        { part: "FileUploadItemMetadata", name: "data-slot", values: "file-upload-item-metadata" },
        {
          part: "FileUploadItemMetadata",
          name: "data-slot",
          values: "file-upload-item-done",
        },
        { part: "FileUploadItemProgress", name: "data-slot", values: "file-upload-item-progress" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          { key: "Tab", description: "Moves focus between the buttons." },
          { key: "Enter / Space", description: "Presses the focused button." },
          { key: "Ctrl + V", description: "Adds the copied files, with focus in the dropzone." },
        ],
      },
    },
  },
});
