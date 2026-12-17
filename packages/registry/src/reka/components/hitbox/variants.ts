import { cva } from "class-variance-authority";

export const hitboxVariants = cva("relative after:absolute after:content-['']", {
  variants: {
    position: {
      all: "after:-inset-(--hitbox-size)",
      top: "after:inset-x-0 after:bottom-full after:-top-(--hitbox-size)",
      bottom: "after:inset-x-0 after:top-full after:-bottom-(--hitbox-size)",
      start: "after:inset-y-0 after:end-full after:-start-(--hitbox-size)",
      end: "after:inset-y-0 after:start-full after:-end-(--hitbox-size)",
      vertical: "after:inset-x-0 after:-inset-y-(--hitbox-size)",
      horizontal: "after:inset-y-0 after:-inset-x-(--hitbox-size)",
    },
    radius: {
      none: "",
      sm: "after:rounded-sm",
      md: "after:rounded-md",
      lg: "after:rounded-lg",
      full: "after:rounded-full",
    },
    debug: {
      true: "after:border after:border-dashed after:border-destructive after:bg-destructive/20",
      false: "",
    },
  },
  defaultVariants: { position: "all", radius: "none", debug: false },
});
