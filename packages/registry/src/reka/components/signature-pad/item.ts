import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "signature-pad",
  title: "Signature Pad",
  categories: ["inputs"],
  description:
    "A box to sign in with a mouse, a pen or a finger, kept as SVG paths and exported as a PNG, JPEG or SVG image.",
  meta: {
    docs: {
      whenToUse: [
        "A form needs a drawn mark, such as a proof of delivery, a consent form or a lease signed on a tablet.",
      ],
      avoid: ["A typed name is enough to agree to terms: use input with checkbox."],
      anatomy: `<SignaturePad>
  <SignaturePadCanvas />
  <SignaturePadUndo />
  <SignaturePadClear />
</SignaturePad>`,
      dataAttributes: [
        { part: "SignaturePad", name: "data-empty", values: "present when nothing is drawn" },
        { part: "SignaturePad", name: "data-disabled", values: "present when disabled" },
        { part: "SignaturePadCanvas", name: "data-empty", values: "present when nothing is drawn" },
        { part: "SignaturePadCanvas", name: "data-drawing", values: "present during a stroke" },
      ],
    },
  },
});
