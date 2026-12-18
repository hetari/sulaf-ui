import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "file-library",
  title: "File Library",
  categories: ["inputs"],
  description: "Saved files for File Upload. Drag one back in and it is not uploaded again.",
  meta: {
    docs: {
      whenToUse: [
        "An add-on of file-upload that keeps uploaded files in the browser, so people can add them again.",
      ],
      avoid: ["On its own: it must be inside FileUpload."],
      anatomy: `<FileUpload>
  <FileUploadDropzone />
  <FileUploadPanel>
    <FileUploadList>
      <FileUploadItem>
        <FileLibraryBadge />
      </FileUploadItem>
    </FileUploadList>
  </FileUploadPanel>
  <FileLibrary />
</FileUpload>`,
      dataAttributes: [
        { part: "FileLibrary", name: "data-slot", values: "file-library" },
        { part: "FileLibrary", name: "data-slot", values: "file-library-item" },
        { part: "FileLibrary", name: "data-dragging", values: "present on a dragged saved file" },
        { part: "FileLibraryBadge", name: "data-slot", values: "file-library-badge" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          { key: "Tab", description: "Moves focus between the saved files." },
          { key: "Enter / Space", description: "Adds or deletes the focused file." },
        ],
      },
    },
  },
});
