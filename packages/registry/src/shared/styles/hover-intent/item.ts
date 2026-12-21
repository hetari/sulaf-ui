import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "hover-intent",
  title: "Hover Intent",
  description:
    "A safe triangle for submenus you build in plain HTML. For tooltips, menus, popovers or anything shadcn-vue has, use shadcn-vue instead.",
  meta: {
    docs: {
      whenToUse: ["A submenu you build yourself in plain HTML, without a menu component."],
      avoid: [
        "A tooltip, hover card or popover: use the shadcn-vue Tooltip, Hover Card or Popover.",
        "A dropdown menu, context menu or menubar: use shadcn-vue. Its submenus already have a safe triangle.",
        "A navigation menu, or anything else shadcn-vue provides: use the shadcn-vue component, not hover-intent.",
      ],
    },
  },
});
