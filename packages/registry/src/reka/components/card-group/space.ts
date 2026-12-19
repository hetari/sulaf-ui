import type { CardGroupContext } from "./types";

/** Sets `--space`, the current gap between two cards. The layers and the pocket share it. */
export function space(group: CardGroupContext) {
  return [
    "[--space:var(--gap)]",
    group.expanded && "[--space:var(--expanded-gap)]",
    group.expandOnHover &&
      "group-hover/card-group:[--space:var(--expanded-gap)] group-has-[:focus-visible]/card-group:[--space:var(--expanded-gap)]",
  ];
}
