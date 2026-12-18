import { z } from "zod";

/** `meta.docs` in item.ts: what the docs pages and agent files are generated from. */
export const docsSchema = z
  .object({
    /** When an agent should pick this item. Short facts, such as "The list is too long to scan." */
    whenToUse: z.array(z.string()).min(1).optional(),
    /** When it should not, and what to use instead. Also combinations that do not work. */
    avoid: z.array(z.string()).min(1).optional(),
    anatomy: z.string().optional(),
    dataAttributes: z
      .array(z.object({ part: z.string(), name: z.string(), values: z.string() }))
      .optional(),
    a11y: z
      .object({
        pattern: z.string().url(),
        keys: z.array(z.object({ key: z.string(), description: z.string() })),
      })
      .optional(),
  })
  .strict();

export type ItemDocs = z.infer<typeof docsSchema>;
