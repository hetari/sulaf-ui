import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "image-effect-pixel",
  title: "Image Effect Pixel",
  categories: ["image-effects"],
  description: "A picture that steps from large pixel blocks to sharp when it scrolls into view.",
  meta: {
    docs: {
      whenToUse: [
        "A large photo, such as a landscape or a cover, arrives with an effect as the reader scrolls to it.",
      ],
      avoid: ["One picture changes into another on hover or click: use pixel-reveal."],
      anatomy: `<ImageEffectPixel src="/photo.jpg" alt="Mountains at sunrise" />`,
      dataAttributes: [
        {
          part: "ImageEffectPixel",
          name: "data-slot",
          values: "image-effect-pixel, image-effect-pixel-image, image-effect-pixel-canvas",
        },
        { part: "ImageEffectPixel", name: "data-state", values: "pixelated | sharp" },
      ],
    },
  },
});
