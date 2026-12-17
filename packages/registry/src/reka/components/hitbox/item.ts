import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "hitbox",
  title: "Hitbox",
  description:
    "Grows the clickable area of a small control without moving anything. Set the size, the sides, and the radius.",

  meta: {
    docs: {
      anatomy: `<Hitbox as-child>
  <Button />
</Hitbox>`,
      dataAttributes: [{ part: "Hitbox", name: "data-slot", values: "hitbox" }],
    },
  },
});
