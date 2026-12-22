import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "cursor",
  title: "Cursor",
  categories: ["media"],
  description:
    "Another person's pointer with a name tag and a short message, for shared canvases, documents and whiteboards.",
  meta: {
    docs: {
      whenToUse: [
        "A shared canvas, document or whiteboard shows where other people are pointing.",
        "A mockup of a multiplayer app needs a collaborator's cursor.",
      ],
      avoid: [
        "Only who is here matters, not where they are: use a row of shadcn-vue Avatars.",
        "Your own mouse: the system pointer already shows it.",
      ],
      anatomy: `<Cursor :x="80" :y="40">
  <CursorPointer />
  <CursorBody>
    <CursorName>Sara</CursorName>
    <CursorMessage>Move this up a bit?</CursorMessage>
  </CursorBody>
</Cursor>`,
      dataAttributes: [
        {
          part: "Cursor",
          name: "data-slot",
          values: "cursor, cursor-pointer, cursor-body, cursor-name, cursor-message",
        },
      ],
    },
  },
});
