import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "cropper",
  title: "Cropper",
  categories: ["media"],
  description:
    "Crop an image or video with resize handles, zoom, rotation, flip and a fixed or free crop area.",
  meta: {
    docs: {
      anatomy: `<Cropper>
  <CropperFile src="/photo.jpg" />
  <CropperSelection>
    <CropperGrid />
    <CropperHandle position="bottom-right" />
  </CropperSelection>
</Cropper>`,
      dataAttributes: [
        { part: "Cropper", name: "data-slot", values: "cropper" },
        { part: "CropperFile", name: "data-slot", values: "cropper-file" },
        { part: "CropperSelection", name: "data-slot", values: "cropper-selection" },
        { part: "CropperHandle", name: "data-slot", values: "cropper-handle" },
        { part: "CropperRotateHandle", name: "data-slot", values: "cropper-rotate-handle" },
        { part: "CropperGrid", name: "data-slot", values: "cropper-grid" },
        { part: "Cropper", name: "data-shape", values: "rectangle | circle" },
        { part: "Cropper", name: "data-disabled", values: "present when disabled" },
        { part: "Cropper", name: "data-dragging", values: "present during a drag" },
        {
          part: "CropperHandle",
          name: "data-position",
          values: "top | bottom | left | right | top-left | top-right | bottom-left | bottom-right",
        },
        { part: "CropperGrid", name: "data-axis", values: "horizontal | vertical" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
        keys: [
          { key: "Arrow keys", description: "Moves the crop area or the focused handle." },
          { key: "Shift + Arrow keys", description: "Moves ten times as far." },
          {
            key: "Arrow keys on a rotate handle",
            description: "Rotates by 1 degree, or 15 with Shift.",
          },
          { key: "+ / -", description: "Zooms in or out when the crop area has focus." },
          { key: "Tab / Shift + Tab", description: "Moves between the crop area and the handles." },
        ],
      },
    },
  },
});
