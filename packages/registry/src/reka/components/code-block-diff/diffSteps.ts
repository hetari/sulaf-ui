import { diffArrays } from "diff";

import type { CodeBlockDiffRow } from "./types";

/**
 * The lines of each step, compared with the step before. A line keeps its `id` for as long as it
 * stays in the code, so it stays one element on screen from step to step.
 */
export function diffSteps(codes: string[]): CodeBlockDiffRow[][] {
  let nextId = 0;
  let lines: string[] = [];
  let ids: number[] = [];

  return codes.map((code, step) => {
    // The Code Block highlighter drops one newline at the end, so the lines match its lines.
    const next = (code.endsWith("\n") ? code.slice(0, -1) : code).split("\n");
    const nextIds: number[] = [];
    const rows: CodeBlockDiffRow[] = [];
    let before = 0;
    let after = 0;

    // The first step has nothing before it, so none of its lines counts as new.
    for (const change of diffArrays(step ? lines : next, next)) {
      for (let i = 0; i < change.value.length; i++) {
        if (change.removed) {
          rows.push({ id: ids[before]!, type: "removed", index: before++ });
          continue;
        }
        const id = change.added || !step ? nextId++ : ids[before++]!;
        nextIds.push(id);
        rows.push({ id, type: change.added ? "added" : "default", index: after++ });
      }
    }

    lines = next;
    ids = nextIds;
    return rows;
  });
}
